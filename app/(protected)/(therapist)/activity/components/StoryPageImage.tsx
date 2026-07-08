'use client';
import { Button } from '@base-ui/react';
import { DotsThreeVerticalIcon, ImageSquareIcon, XIcon } from '@phosphor-icons/react';
import { useSingleImageGeneration } from '../../hooks/useSingleImageGeneration';
import { useSocialStoryStore } from '../../stores/useSocialStoryStore';
import { SocialStorySchema } from '@/app/(protected)/types';
import { useEffect, useRef } from 'react';
import Menu from '@/components/common/Menu';

// Auto-generate trigger — must be wrapped in Suspense
function AutoGenerateTrigger({ pageIndex, initialPrompt, shouldGenerate }: {
    pageIndex: number;
    initialPrompt: string;
    shouldGenerate: boolean;
}) {
    const { generate } = useSingleImageGeneration(pageIndex);
    const hasTriggered = useRef(false);

    useEffect(() => {
        if (shouldGenerate && !hasTriggered.current) {
            hasTriggered.current = true;
            generate(initialPrompt);
        }
    }, [shouldGenerate, initialPrompt, generate]);

    return null;
}

export default function StoryPageImage({
    pageIndex,
    imageSrc,
    initialPrompt,
    autoGenerate = false,
    autoSaveAction,
}: {
    pageIndex: number;
    imageSrc?: string;
    initialPrompt: string;
    autoGenerate?: boolean;
    autoSaveAction: (story: SocialStorySchema) => Promise<void>;
}) {
    const { generate, cancel } = useSingleImageGeneration(pageIndex);
    const progress = useSocialStoryStore(s => s.imageProgress[pageIndex]);
    const clearImageProgress = useSocialStoryStore(s => s.clearImageProgress);
    const clearPageImage = useSocialStoryStore(s => s.clearPageImage);

    const discardImage = async () => {
        clearImageProgress(pageIndex);
        clearPageImage(pageIndex);

        // Save the updated story to database
        const state = useSocialStoryStore.getState();
        const storyToSave: SocialStorySchema = {
            ...state.originalStory,
            pages: state.history.map(ph => ph.states[ph.index]),
        };
        await autoSaveAction(storyToSave);
    };

    const isGenerating = progress?.status === 'generating';
    const isError = progress?.status === 'error';

    const fullImageUrl = imageSrc?.startsWith('/')
        ? `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'}${imageSrc}`
        : imageSrc;

    return (
        <div className="min-h-72 rounded-2xl border border-merino-300 w-full flex items-center justify-center relative overflow-hidden">
            {autoGenerate && (
                <AutoGenerateTrigger
                    pageIndex={pageIndex}
                    initialPrompt={initialPrompt}
                    shouldGenerate={autoGenerate && !fullImageUrl}
                />
            )}
            {fullImageUrl && !isGenerating ? (
                <div className='h-full w-full relative'>
                    <Menu
                        trigger={
                            <Button className="absolute right-3 top-3 button-primary p-1">
                                <DotsThreeVerticalIcon size={20} />
                            </Button>
                        }
                        items={[
                            { label: "Regenerate", onClick: () => generate(initialPrompt+"\nRegenerate this image") },
                            { label: "Discard Image", onClick: discardImage },
                        ]}
                        positionerProps={{ side: 'bottom', align: 'end', sideOffset: 6}}
                    />
                    <img
                        src={fullImageUrl}
                        alt={initialPrompt}
                        className="w-full h-full object-contain"
                    />
                </div>
            ) : isGenerating ? (
                <div className="w-full h-full flex flex-col items-center justify-center gap-4 p-6">
                    <div className="w-full max-w-xs">
                        <div className="flex justify-between text-xs text-mineshaft-600 mb-1">
                            <span>{progress?.message || 'Generating...'}</span>
                            <span>{progress?.percent ?? 0}%</span>
                        </div>
                        <div className="w-full h-2 bg-merino-200 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-gin-500 transition-all duration-300 ease-out"
                                style={{ width: `${progress?.percent ?? 0}%` }}
                            />
                        </div>
                    </div>
                    <Button
                        onClick={cancel}
                        className="button-destructive text-xs px-3 py-1 flex items-center gap-1"
                    >
                        <XIcon size={14} />
                        Cancel
                    </Button>
                </div>
            ) : (
                <div className="w-full h-full flex flex-col items-center justify-center gap-3">
                    <ImageSquareIcon size={64} weight="fill" className="text-merino-400" />
                    {isError && (
                        <p className="text-xs text-red-600 text-center px-4">{progress?.message}</p>
                    )}
                    <Button
                        className="button-primary"
                        onClick={() => generate(initialPrompt)}
                    >
                        {isError ? 'Retry' : 'Generate Image'}
                    </Button>
                </div>
            )}
        </div>
    );
}
