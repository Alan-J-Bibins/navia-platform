'use client';
import {
    SentenceItem,
    StorySchema,
    useSocialStoryGenerationState,
} from '@/stores/SocialStoryStateStore';
import { useMutation } from '@tanstack/react-query';
import { Scale, Shell, Sparkle, Sparkles } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import { toast } from 'sonner';
export type ApiStoryPage = {
    page_number: number;
    sentences: SentenceItem[];
};
export type ApiStorySchema = {
    title: string;
    pages: ApiStoryPage[];
    target_age: number;
};
// 1. MOVED OUTSIDE: Prevents re-creation on every render & preserves focus
function SocialStorySentenceField({
    page_number,
    sentence,
    isRegenerating,
    onRegenerate,
}: {
    page_number: number;
    sentence: SentenceItem;
    isRegenerating: boolean;
    onRegenerate: (page_number: number, sentence_id: number) => void;
}) {
    const updateSentence = useSocialStoryGenerationState(
        (state) => state.updateSentence,
    );
    // 2. LOADING SKELETON: Matches your layout structure
    if (isRegenerating) {
        return (
            <div className="flex gap-2 items-center w-fit">
                <div className="w-8 h-8 rounded-full bg-secondary/20 animate-pulse" />
                <div className="h-6 w-48 bg-secondary/20 rounded animate-pulse" />
                <div className="w-16 h-6 rounded-full bg-secondary/20 animate-pulse" />
            </div>
        );
    }
    return (
        <div className="flex gap-2 items-center w-fit group">
            <button
                onClick={() => onRegenerate(page_number, sentence.id)}
                className="button-secondary invisible group-hover:visible group-hover:motion-preset-blur-right
                motion-blur-out-sm -motion-translate-x-out group-hover:motion-ease-in-out-back"
            >
                <Sparkles />
            </button>

            <div className="inline-grid">
                <input
                    name="sentence"
                    value={sentence.text} // 3. CONTROLLED: Updates immediately when store changes
                    className="col-start-1 row-start-1 w-full bg-transparent border-none p-0 focus:outline-none focus:ring-0
                    enabled:hover:underline
                    selection:bg-secondary-300/60"
                    style={{ minWidth: '1ch' }}
                    onChange={(e) =>
                        updateSentence(
                            String(e.currentTarget.value),
                            page_number,
                            sentence.id,
                        )
                    }
                />
                <span className="col-start-1 row-start-1 invisible whitespace-pre px-1 pointer-events-none">
                    {sentence.text || ' '}
                </span>
            </div>
            <span className="rounded-full bg-secondary/40 p-2 text-xs">
                {sentence.type}
            </span>
        </div>
    );
}
export default function Page() {
    const storySchema = useSocialStoryGenerationState(
        (state) => state.storySchema,
    );
    const generationStatus = useSocialStoryGenerationState(
        (state) => state.status,
    );
    const generationError = useSocialStoryGenerationState(
        (state) => state.error,
    );
    const clearGenerationState = useSocialStoryGenerationState(
        (state) => state.clearState,
    );
    const isGenerating = useSocialStoryGenerationState(
        (state) => state.isGenerating,
    );
    const setStorySchema = useSocialStoryGenerationState(
        (state) => state.setStorySchema,
    );
    const updatePageImage = useSocialStoryGenerationState(
        (state) => state.updatePageImage,
    );
    const setStatus = useSocialStoryGenerationState((state) => state.setStatus);
    const setError = useSocialStoryGenerationState((state) => state.setError);
    const setIsGenerating = useSocialStoryGenerationState(
        (state) => state.setIsGenerating,
    );

    const [previousSituation, setPreviousSituation] = useState<string>('');
    const [situation, setSituation] = useState<string>('');
    // 4. TRACKS WHICH SENTENCE IS LOADING
    const [regeneratingSentence, setRegeneratingSentence] = useState<{
        page: number;
        id: number;
    } | null>(null);
    const judgeSocialStoryMutation = useMutation({
        mutationFn: async () => {
            const res = await fetch(
                'http://localhost:8000/activity/social_story/judge',
                {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ story: storySchema }),
                },
            );
            if (!res.ok) throw new Error('Failed to judge story');
            return res.json() as Promise<{ score: number; remarks: string[] }>;
        },
        onError: (error) => {
            toast.error(`Error: ${error.message}`);
        },
    });
    const { data: judgeResult, isPending: judgeResultPending } =
        judgeSocialStoryMutation;
    async function regenerateSentence(
        page_number: number,
        sentence_id: number,
        modification_prompt?: string,
    ) {
        const currentStory =
            useSocialStoryGenerationState.getState().storySchema;
        if (!currentStory) return;

        setRegeneratingSentence({ page: page_number, id: sentence_id });
        setStatus('Regenerating sentence...');

        try {
            const response = await fetch(
                `http://localhost:8000/activity/social_story/regenerate_sentence`,
                {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        story: currentStory,
                        sentence_id,
                        modification_prompt: modification_prompt || null,
                    }),
                },
            );
            if (!response.ok || !response.body)
                throw new Error('Failed to connect to regeneration stream');

            const reader = response.body.getReader();
            const decoder = new TextDecoder();
            let buffer = '';

            while (true) {
                const { done, value } = await reader.read();
                if (done) break;
                buffer += decoder.decode(value, { stream: true });
                const chunks = buffer.split('\n\n');
                buffer = chunks.pop() || '';

                for (const chunk of chunks) {
                    if (chunk.startsWith('data: ')) {
                        const jsonStr = chunk.slice(6);
                        const data = JSON.parse(jsonStr);
                        switch (data.type) {
                            case 'status':
                                setStatus(data.message);
                                break;
                            case 'sentence':
                                const newSentence: SentenceItem =
                                    typeof data.data === 'string'
                                        ? JSON.parse(data.data)
                                        : data.data;
                                const updatedSchema = { ...currentStory };
                                updatedSchema.pages = updatedSchema.pages.map(
                                    (page) =>
                                        page.page_number === page_number
                                            ? {
                                                  ...page,
                                                  sentences: page.sentences.map(
                                                      (s) =>
                                                          s.id === sentence_id
                                                              ? newSentence
                                                              : s,
                                                  ),
                                              }
                                            : page,
                                );
                                setStorySchema(updatedSchema);
                                toast.success(
                                    'Sentence regenerated successfully',
                                );
                                break;
                            case 'error':
                                setError(data.message);
                                toast.error(data.message);
                                break;
                            case 'complete':
                                setStatus('');
                                break;
                        }
                    }
                }
            }
        } catch (error) {
            const errorMessage =
                error instanceof Error ? error.message : String(error);
            setError(errorMessage);
            toast.error(errorMessage);
        } finally {
            setRegeneratingSentence(null); // 5. ALWAYS CLEAR LOADING STATE
        }
    }
    async function handleJudgeSocialStoryRequest() {
        try {
            const { score, remarks } =
                await judgeSocialStoryMutation.mutateAsync();
            console.log('Score:', score, 'Remarks:', remarks);
        } catch (error) {
            console.error('Judging failed:', error);
        }
    }
    async function handleSocialStoryStream(
        situation: string,
        generate_images: boolean,
    ) {
        try {
            const response = await fetch(
                `http://localhost:8000/activity/social_story`,
                {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ situation, generate_images }),
                },
            );
            if (!response.ok || !response.body)
                throw new Error('Failed to connect to stream');

            const reader = response.body.getReader();
            const decoder = new TextDecoder();
            let buffer = '';
            while (true) {
                const { done, value } = await reader.read();
                if (done) break;
                buffer += decoder.decode(value, { stream: true });
                const chunks = buffer.split('\n\n');
                buffer = chunks.pop() || '';
                for (const chunk of chunks) {
                    if (chunk.startsWith('data: ')) {
                        try {
                            const jsonStr = chunk.slice(6);
                            const data = JSON.parse(jsonStr);
                            switch (data.type) {
                                case 'status':
                                    setStatus(data.message);
                                    toast.info(data.message);
                                    break;
                                case 'story':
                                    const rawData =
                                        typeof data.data === 'string'
                                            ? JSON.parse(data.data)
                                            : data.data;
                                    const apiSchema = rawData as ApiStorySchema;
                                    setStorySchema({
                                        title: apiSchema.title,
                                        target_age: apiSchema.target_age,
                                        pages: apiSchema.pages.map((page) => ({
                                            page_number: page.page_number,
                                            sentences: page.sentences,
                                            image_src: null,
                                        })),
                                    });
                                    break;
                                case 'image':
                                    updatePageImage(
                                        data.page,
                                        `data:image/png;base64,${data.data}`,
                                    );
                                    break;
                                case 'error':
                                    setError(data.message);
                                    break;
                                case 'complete':
                                    setIsGenerating(false);
                                    toast.success('Generation complete');
                                    break;
                            }
                        } catch (e) {
                            console.log('Failed to parse SSE message:', e);
                        }
                    }
                }
            }
        } catch (error) {
            const errorMessage =
                error instanceof Error ? error.message : String(error);
            toast.error(errorMessage);
            clearGenerationState();
        }
    }
    return (
        <div className="p-4 flex flex-col gap-2">
            <h1 className="text-6xl font-light text-accent-500">Navia</h1>
            <h3 className="font-semibold text-4xl">Social Story Activity</h3>
            <div className="flex justify-between items-start">
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        const formData = new FormData(e.currentTarget);
                        const generate_images = Boolean(
                            formData.get('generate_images'),
                        );
                        clearGenerationState();
                        judgeSocialStoryMutation.reset();
                        setIsGenerating(true);
                        setPreviousSituation(situation);
                        handleSocialStoryStream(situation, generate_images);
                    }}
                    className="flex gap-2 items-start"
                >
                    <div className="flex flex-col gap-2">
                        <input
                            name="situation"
                            value={situation}
                            placeholder="Enter the situation"
                            className="input-alphanumeric-field"
                            required
                            autoComplete="off"
                            disabled={isGenerating}
                            onChange={(e) =>
                                setSituation(e.currentTarget.value)
                            }
                        />
                        <div className="flex items-center gap-2">
                            <label
                                htmlFor="generate_images"
                                className="text-sm"
                            >
                                Generate Images?
                            </label>
                            <input
                                name="generate_images"
                                type="checkbox"
                                className="accent-accent rounded-full border border-accent"
                                disabled={isGenerating}
                            />
                        </div>
                    </div>
                    <button
                        className="button-primary flex items-center gap-1 font-bold w-fit"
                        disabled={isGenerating}
                    >
                        <Sparkle />
                        {previousSituation !== '' &&
                        previousSituation === situation
                            ? 'Regenerate'
                            : 'Generate'}
                    </button>
                </form>
                {storySchema && (
                    <button
                        type="button"
                        className="button-secondary flex items-center gap-1"
                        onClick={handleJudgeSocialStoryRequest}
                        disabled={judgeResultPending}
                    >
                        <Scale />
                        {judgeResultPending ? 'Judging...' : 'Judge Story'}
                    </button>
                )}
            </div>
            <div className="flex items-start gap-8">
                {(storySchema || generationStatus !== '') && (
                    <div className="flex flex-col gap-4 justify-center mx-auto">
                        {storySchema && (
                            <div className="flex flex-col gap-4 justify-center items-start motion-preset-blur-down">
                                <h3 className="text-2xl font-bold">
                                    {storySchema.title}
                                </h3>
                                {storySchema.pages.map((page) => (
                                    <div
                                        key={`${storySchema.title}-${page.page_number}`}
                                        className="flex flex-col gap-2"
                                    >
                                        <span className="text-xl font-medium">
                                            {' '}
                                            Page {page.page_number}{' '}
                                        </span>
                                        {page.image_src && (
                                            <Image
                                                src={page.image_src}
                                                alt={'Page ' + page.page_number}
                                                height={200}
                                                width={200}
                                            />
                                        )}
                                        <div className="flex flex-col">
                                            {page.sentences.map((sentence) => (
                                                <SocialStorySentenceField
                                                    key={`${page.page_number}-sentence-${sentence.id}`}
                                                    page_number={
                                                        page.page_number
                                                    }
                                                    sentence={sentence}
                                                    isRegenerating={
                                                        regeneratingSentence?.page ===
                                                            page.page_number &&
                                                        regeneratingSentence?.id ===
                                                            sentence.id
                                                    }
                                                    onRegenerate={
                                                        regenerateSentence
                                                    }
                                                />
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                        {!storySchema && (
                            <Shell
                                size={48}
                                className="motion-preset-spin text-secondary-500"
                            />
                        )}
                    </div>
                )}
                {!judgeResultPending && judgeResult ? (
                    <div className="mt-4 p-4 border rounded-2xl bg-primary/40 max-w-1/2 motion-preset-blur-left">
                        <h3 className="text-xl font-bold">Story Judgement</h3>
                        <p className="text-2xl font-semibold">
                            Score: {judgeResult.score}
                        </p>
                        {judgeResult.remarks.length > 0 && (
                            <ul className="list-disc pl-5 mt-2">
                                {judgeResult.remarks.map((remark, index) => (
                                    <li
                                        key={index}
                                        className="text-sm text-muted-foreground"
                                    >
                                        {remark}
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                ) : (
                    judgeResultPending && (
                        <Shell
                            size={48}
                            className="motion-preset-spin text-secondary-500"
                        />
                    )
                )}
            </div>
        </div>
    );
}
