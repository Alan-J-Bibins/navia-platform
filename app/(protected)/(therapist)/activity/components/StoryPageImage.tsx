'use client';
import { Button } from '@base-ui/react';
import { DotsThreeVerticalIcon, ImageSquareIcon, InfoIcon, XIcon } from '@phosphor-icons/react';
import { useSingleImageGeneration } from '../../hooks/useSingleImageGeneration';
import { useSocialStoryStore } from '../../stores/useSocialStoryStore';
import { SocialStorySchema } from '@/app/(protected)/types';
import { useEffect, useRef } from 'react';
import Menu from '@/components/common/Menu';

// Auto-generate trigger — must be wrapped in Suspense
function AutoGenerateTrigger({ pageIndex, initialPrompt, shouldGenerate, stylePrompt }: {
    pageIndex: number;
    initialPrompt: string;
    shouldGenerate: boolean;
    stylePrompt?: string;
}) {
    const { generate } = useSingleImageGeneration(pageIndex);
    const hasTriggered = useRef(false);

    useEffect(() => {
        if (shouldGenerate && !hasTriggered.current) {
            hasTriggered.current = true;
            generate(initialPrompt + "\n" + stylePrompt);
        }
    }, [shouldGenerate, initialPrompt, generate, stylePrompt]);

    return null;
}

export default function StoryPageImage({
    pageIndex,
    imageSrc,
    initialPrompt,
    autoGenerate = false,
    autoSaveAction,
    stylePrompt
}: {
    pageIndex: number;
    imageSrc?: string;
    initialPrompt: string;
    autoGenerate?: boolean;
    autoSaveAction: (story: SocialStorySchema) => Promise<void>;
    stylePrompt?: string;
}) {
    const { generate, cancel } = useSingleImageGeneration(pageIndex);
    const progress = useSocialStoryStore(s => s.imageProgress[pageIndex]);
    const clearImageProgress = useSocialStoryStore(s => s.clearImageProgress);
    const clearPageImage = useSocialStoryStore(s => s.clearPageImage);
    const setPageImage = useSocialStoryStore(s => s.setPageImage)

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
                    stylePrompt={stylePrompt}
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
                            { label: "Regenerate", onClick: () => generate(initialPrompt + "\n" + stylePrompt + "\nRegenerate this image") },
                            { label: "Discard Image", onClick: discardImage },
                        ]}
                        positionerProps={{ side: 'bottom', align: 'end', sideOffset: 6 }}
                    />
                    <div className="absolute left-3 top-3 group/prompt">
                        <button className="p-1 bg-white/80 hover:bg-white rounded-full shadow-sm transition-all">
                            <InfoIcon size={16} className="text-mineshaft-600" />
                        </button>
                        <div className="absolute left-0 top-full mt-2 w-64 p-3 bg-white rounded-2xl shadow-lg border border-merino-200 text-xs text-mineshaft-700
                        opacity-0 invisible group-hover/prompt:opacity-100 group-hover/prompt:visible transition-all z-10">
                            <p className="font-medium mb-1 text-mineshaft-900">Prompt:</p>
                            <p className="line-clamp-6">{initialPrompt}</p>
                            <p className="font-medium mt-2 mb-1 text-mineshaft-900">Style Prompt:</p>
                            <p className="line-clamp-6">{stylePrompt}</p>
                        </div>
                    </div>


                    <img
                        src={fullImageUrl}
                        alt={initialPrompt}
                        className="w-full max-h-72 object-cover"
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
                // In the empty state section:
                <div className="w-full h-full flex flex-col items-center justify-center gap-3">
                    <ImageSquareIcon size={64} weight="fill" className="text-merino-400" />
                    {isError && (
                        <p className="text-xs text-red-600 text-center px-4">{progress?.message}</p>
                    )}
                    <Button className="button-primary" onClick={() => generate(initialPrompt + "\n" + stylePrompt + "\nRegenerate this image")}>
                        {isError ? 'Retry' : 'Generate Image'}
                    </Button>
                    <ImageUploader
                        pageIndex={pageIndex}
                        onUploadSuccess={async (imageUrl) => {
                            setPageImage(pageIndex, imageUrl);
                            const state = useSocialStoryStore.getState();
                            const storyToSave: SocialStorySchema = {
                                ...state.originalStory,
                                pages: state.history.map(ph => ph.states[ph.index]),
                            };
                            await autoSaveAction(storyToSave);
                        }}
                    />
                </div>
            )}
        </div>
    );
}

function ImageUploader({ pageIndex, onUploadSuccess, onUploadError }: {
    pageIndex: number;
    onUploadSuccess: (imageUrl: string) => void;
    onUploadError?: (error: string) => void;
}) {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const setImageProgress = useSocialStoryStore(s => s.setImageProgress);

    const handleClick = () => fileInputRef.current?.click();

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        e.target.value = ''; // Reset so same file can be re-selected

        if (!file.type.startsWith('image/')) {
            const msg = 'Please select an image file';
            onUploadError?.(msg);
            return;
        }

        try {
            const formData = new FormData();
            formData.append('file', file);

            const response = await fetch('/api/upload-image', {
                method: 'POST',
                body: formData,
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({ error: 'Upload failed' }));
                throw new Error(errorData.error || 'Upload failed');
            }

            const data = await response.json();
            onUploadSuccess(data.url);
        } catch (err) {
            const msg = (err as Error).message || 'Upload failed';
            onUploadError?.(msg);
            setImageProgress(pageIndex, {
                status: 'error',
                message: msg,
                percent: 0,
            });
        }
    };

    return (
        <>
            <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleFileChange}
            />
            <Button className="button-secondary" onClick={handleClick}>
                Upload Image
            </Button>
        </>
    );
}
