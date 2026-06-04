"use client"
import { SentenceItem, StorySchema, useSocialStoryGenerationState } from "@/stores/SocialStoryStateStore";
import { useMutation } from "@tanstack/react-query";
import { Scale, Shell, Sparkle } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { toast } from "sonner";

export type ApiStoryPage = {
    page_number: number;
    sentences: SentenceItem[];
};
export type ApiStorySchema = {
    title: string;
    pages: ApiStoryPage[];
    target_age: number;
};

export default function Page() {

    const storySchema = useSocialStoryGenerationState((state) => state.storySchema);
    const generationStatus = useSocialStoryGenerationState((state) => state.status)
    const generationError = useSocialStoryGenerationState((state) => state.error);
    const clearGenerationState = useSocialStoryGenerationState((state) => state.clearState);
    const isGenerating = useSocialStoryGenerationState((state) => state.isGenerating);
    const setStorySchema = useSocialStoryGenerationState((state) => state.setStorySchema);
    const updatePageImage = useSocialStoryGenerationState((state) => state.updatePageImage);
    const setStatus = useSocialStoryGenerationState((state) => state.setStatus);
    const setError = useSocialStoryGenerationState((state) => state.setError);
    const setIsGenerating = useSocialStoryGenerationState((state) => state.setIsGenerating);
    const [previousSituation, setPreviousSituation] = useState<string>("");
    const [situation, setSituation] = useState<string>("");

    const judgeSocialStoryMutation = useMutation({
        mutationFn: async () => {
            console.log(storySchema);
            const res = await fetch('http://localhost:8000/activity/social_story/judge', {
                method: "POST",
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ story: storySchema }),
            });

            if (!res.ok) throw new Error('Failed to judge story');

            return res.json() as Promise<{ score: number; remarks: string[] }>;
        }, onError: (error) => {
            toast.error(`Error: ${error.message}`);
        }
    });

    const { data: judgeResult, isPending: judgeResultPending } = judgeSocialStoryMutation;

    async function handleJudgeSocialStoryRequest() {
        try {
            // mutateAsync returns the parsed JSON from mutationFn
            const { score, remarks } = await judgeSocialStoryMutation.mutateAsync();

            console.log("Score:", score);
            console.log("Remarks:", remarks);

            // Use score/remarks here (e.g., show in a toast or modal)
        } catch (error) {
            console.error("Judging failed:", error);
        }
    }

    async function handleSocialStoryStream(situation: string, generate_images: boolean) {
        try {

            const response = await fetch(`http://localhost:8000/activity/social_story`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ situation, generate_images }),
            });
            if (!response.ok || !response.body) {
                throw new Error('Failed to connect to stream');
            }
            const reader = response.body.getReader();
            const decoder = new TextDecoder();
            let buffer = '';
            while (true) {
                const { done, value } = await reader.read();
                if (done) break;
                // Decode chunk and append to buffer
                buffer += decoder.decode(value, { stream: true });

                // Split by SSE delimiter (\n\n)
                const chunks = buffer.split('\n\n');

                // Keep the last incomplete chunk in the buffer for the next iteration
                buffer = chunks.pop() || '';
                for (const chunk of chunks) {
                    if (chunk.startsWith('data: ')) {
                        try {
                            const jsonStr = chunk.slice(6); // Remove 'data: ' prefix
                            const data = JSON.parse(jsonStr);
                            switch (data.type) {
                                case 'status':
                                    // Update loading text / progress bar
                                    setStatus(data.message);
                                    toast.info(data.message)
                                    console.log('Status:', data.message);
                                    break;

                                case 'story':
                                    // Set story text state immediately
                                    const rawData = typeof data.data === 'string' ? JSON.parse(data.data) : data.data;
                                    const apiSchema = rawData as ApiStorySchema;
                                    // 2. Map to your Store's StorySchema
                                    const mappedSchema: StorySchema = {
                                        title: apiSchema.title,
                                        target_age: apiSchema.target_age, // Ensure this matches your store type
                                        pages: apiSchema.pages.map(page => ({
                                            page_number: page.page_number,
                                            sentences: page.sentences,
                                            image_src: null // Initialize as null; updatePageImage will fill this later
                                        }))
                                    };
                                    setStorySchema(mappedSchema);
                                    break;

                                case 'image':
                                    // Add image to the specific page index
                                    console.log(`Image ${data.page} ready at:`, data.path);
                                    const imageSrc = `data:image/png;base64,${data.data}`;
                                    updatePageImage(data.page, imageSrc);
                                    break;

                                case 'error':
                                    // Handle error state
                                    setError(data.message);
                                    console.log('Stream Error:', data.message);
                                    break;

                                case 'complete':
                                    setIsGenerating(false);
                                    console.log('Generation complete');
                                    toast.success('Generation complete')
                                    break;
                            }
                        } catch (e) {
                            console.log('Failed to parse SSE message:', e);
                        }
                    }
                }
            }
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : String(error);
            toast.error(errorMessage);
            clearGenerationState();
            console.log(error);
        }
    }
    return (
        <div className="p-4 flex flex-col gap-2">
            <h1 className="text-6xl font-bold">Navia Modules</h1>

            <h3 className="font-semibold text-4xl">Social Story Activity</h3>
            <div className="flex justify-between items-start">
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        const formData = new FormData(e.currentTarget);
                        const generate_images = Boolean(formData.get('generate_images'))
                        clearGenerationState();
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
                            onChange={(e) => setSituation(e.currentTarget.value)}
                        />
                        <div className="flex items-center gap-2">
                            <label htmlFor="generate_images" className="text-sm">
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
                        {previousSituation !== "" && previousSituation === situation ? "Regenerate" : "Generate"}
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
                        Judge Story
                    </button>
                )}
            </div>
            <div className="flex items-start gap-8">
                {generationStatus !== "" && (
                    <div className="flex flex-col gap-4 justify-center mx-auto">
                        {storySchema && (
                            <div className="flex flex-col gap-4 justify-center items-start">
                                <h3 className="text-2xl font-bold">
                                    {storySchema.title}
                                </h3>
                                {storySchema.pages && storySchema.pages.map((page) => (
                                    <div key={storySchema.title + page.page_number} className="flex flex-col gap-2">
                                        <span className="text-xl font-medium"> Page {page.page_number} </span>
                                        {page.image_src && (
                                            <Image
                                                src={page.image_src}
                                                alt={"Page " + page.page_number}
                                                height={200}
                                                width={200}
                                            />
                                        )}
                                        <div className="flex flex-col">
                                            {page.sentences.map((sentence, index) => (
                                                <div key={storySchema.title + page.page_number + "sentence" + index}
                                                    className="flex gap-2 w-fit text-center"
                                                >
                                                    <span className="text-center"> {sentence.text} </span>
                                                    <span className="rounded-full bg-secondary/40 p-2 text-xs">{sentence.type}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                        {!storySchema && (
                            <Shell size={48} className="motion-preset-spin text-secondary-500" />
                        )}
                    </div>
                )}
                {!judgeResultPending && judgeResult ? (
                    <div className="mt-4 p-4 border rounded-2xl bg-primary/40 max-w-1/2">
                        <h3 className="text-xl font-bold">Story Judgment</h3>
                        <p className="text-2xl font-semibold">Score: {judgeResult.score}</p>

                        {judgeResult.remarks.length > 0 && (
                            <ul className="list-disc pl-5 mt-2">
                                {judgeResult.remarks.map((remark, index) => (
                                    <li key={index} className="text-sm text-muted-foreground">
                                        {remark}
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                ) : judgeResultPending && (
                    <Shell size={48} className="motion-preset-spin text-secondary-500" />
                )}
            </div>
        </div>
    )
}

