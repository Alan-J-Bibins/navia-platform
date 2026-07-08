'use client';
import { Button } from '@base-ui/react';
import { DotsThreeVerticalIcon, ImageSquareIcon, InfoIcon, SparkleIcon, TrashIcon, XIcon } from '@phosphor-icons/react';
import { useSingleImageGeneration } from '../../hooks/useSingleImageGeneration';
import { useSocialStoryStore } from '../../stores/useSocialStoryStore';
import { SocialStorySchema } from '@/app/(protected)/types';
import { useCallback, useEffect, useRef, useState } from 'react';
import Menu from '@/components/common/Menu';
import { useAppForm } from '@/lib/form';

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
                <div className="h-full w-full relative group/drawer overflow-hidden">
                    <img
                        src={fullImageUrl}
                        alt={initialPrompt}
                        className="w-full max-h-72 object-cover"
                    />
                    <ImageOptionsDrawer
                        pageIndex={pageIndex}
                        initialPrompt={initialPrompt}
                        stylePrompt={stylePrompt}
                        isGenerating={isGenerating}
                        autoSaveAction={autoSaveAction}
                        onGenerate={(combinedPrompt) => generate(combinedPrompt)}
                        onDiscard={discardImage}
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

function ImageOptionsDrawer({
    pageIndex,
    initialPrompt,
    stylePrompt,
    onGenerate,
    onDiscard,
    isGenerating,
    autoSaveAction,

}: {
    pageIndex: number;
    initialPrompt: string;
    stylePrompt?: string;
    onGenerate: (combinedPrompt: string) => void;
    onDiscard: () => void;
    isGenerating: boolean;
    autoSaveAction: (story: SocialStorySchema) => Promise<void>;

}) {

    const setPageVisualPrompt = useSocialStoryStore(s => s.setPageVisualPrompt);
    const setStylePrompt = useSocialStoryStore(s => s.setStylePrompt);
    const form = useAppForm({
        defaultValues: {
            initialPrompt: initialPrompt,
            stylePrompt: stylePrompt ?? '',
        },
        onSubmit: async ({ value }) => {
            // Update prompts in store
            setPageVisualPrompt(pageIndex, value.initialPrompt);
            setStylePrompt(value.stylePrompt);

            // Build combined prompt for generation
            const combined = [value.initialPrompt, value.stylePrompt, 'Regenerate this image']
                .filter(Boolean)
                .join('\n');

            // Save to DB
            const state = useSocialStoryStore.getState();
            const storyToSave: SocialStorySchema = {
                ...state.originalStory,
                pages: state.history.map(ph => ph.states[ph.index]),
            };
            await autoSaveAction(storyToSave);

            // Generate with new prompts
            onGenerate(combined);
        },

    });

    // Sync form values when props change (e.g., page switch)
    useEffect(() => {
        form.setFieldValue('initialPrompt', initialPrompt);
    }, [initialPrompt]);

    useEffect(() => {
        form.setFieldValue('stylePrompt', stylePrompt ?? '');
    }, [stylePrompt]);

    return (
        <div
            className="absolute inset-x-0 bottom-0 z-20
                       bg-white/80 backdrop-blur-sm border-t border-merino-300
                       rounded-b-2xl shadow-lg
                       translate-y-full group-hover/drawer:translate-y-0
                       transition-transform duration-800 ease-out-quint
                       flex flex-col gap-2 p-3"
        >
            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    form.handleSubmit();
                }}
                className="flex flex-col gap-2 text-xs"
            >
                <form.AppField name="initialPrompt">
                    {(field) => (
                        <field.AppTextarea
                            label="Prompt"
                            rows={2}
                            disabled={isGenerating}
                        />
                    )}
                </form.AppField>

                <form.AppField name="stylePrompt">
                    {(field) => (
                        <field.AppTextarea
                            label="Style Prompt"
                            rows={4}
                            disabled={isGenerating}
                        />
                    )}
                </form.AppField>

                <div className="flex items-center gap-2 mt-1">
                    <Button
                        type="submit"
                        disabled={isGenerating}
                        className="button-primary flex-1 text-xs py-1.5 flex items-center justify-center gap-1.5"
                    >
                        <SparkleIcon size={14} weight="fill" />
                        {isGenerating ? 'Generating…' : 'Regenerate'}
                    </Button>
                    <Button
                        onClick={onDiscard}
                        disabled={isGenerating}
                        className="button-destructive text-xs px-3 py-1.5 flex items-center gap-1"
                    >
                        <TrashIcon size={14} />
                        Discard
                    </Button>
                </div>
            </form>
        </div>
    );
}
