'use client';
import { Button } from '@base-ui/react';
import { ImageSquareIcon, XIcon } from '@phosphor-icons/react';
import { useSingleImageGeneration } from '../../hooks/useSingleImageGeneration';
import { useSocialStoryStore } from '../../stores/useSocialStoryStore';

export default function StoryPageImage({
    pageIndex,
    imageSrc,
    initialPrompt,
}: {
    pageIndex: number;
    imageSrc?: string;
    initialPrompt: string;
}) {
    const { generate, cancel } = useSingleImageGeneration(pageIndex);
    const progress = useSocialStoryStore(s => s.imageProgress[pageIndex]);

    const isGenerating = progress?.status === 'generating';
    const isError = progress?.status === 'error';

    // Build full URL for backend images
    const fullImageUrl = imageSrc?.startsWith('/')
        ? `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'}${imageSrc}`
        : imageSrc;

    return (
        <div className="min-h-72 rounded-2xl border border-merino-300 w-full flex items-center justify-center relative overflow-hidden">
            {fullImageUrl ? (
                <div className='h-72 w-full'>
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
