'use client';
import { useEffect, useMemo, useRef } from 'react';
import { SocialStorySchema } from '@/app/(protected)/types';
import { useSocialStoryStore, initStoryStore } from '../..//stores/useSocialStoryStore';
import { useStoryEvaluation } from '../../hooks/useStoryEvaluation';
import { useImageGeneration } from '../../hooks/useImageGeneration';
import SocialStoryViewer from './SocialStoryViewer';
import SocialStoryEvaluator from './SocialStoryEvaluator';
import SocialStoryEditSummary from './SocialStoryEditSummary';
import SocialStoryActions from './SocialStoryActions';
import PageReadabilityEvaluator from './PageReadabilityEvaluator';

export default function SocialStoryContainer({
    story,
    generateImages,
    autoSaveAction,
    discardAction,
    publishAction,
}: {
    story: SocialStorySchema;
    generateImages: boolean;
    autoSaveAction: (story: SocialStorySchema) => Promise<void>;
    discardAction: () => Promise<void>;
    publishAction: (story: SocialStorySchema) => Promise<void>;
}) {
    // ── Initialize store synchronously ─────────────────────────────
    const isInitialized = useRef<boolean | null>(null);
    if (isInitialized.current == null) {
        initStoryStore(story);
        isInitialized.current = true;
    }

    // ── Select state ───────────────────────────────────────────────
    const phase = useSocialStoryStore(s => s.phase);
    const activePage = useSocialStoryStore(s => s.activePage);
    const originalStory = useSocialStoryStore(s => s.originalStory);
    const history = useSocialStoryStore(s => s.history);
    const imageProgress = useSocialStoryStore(s => s.imageProgress);

    // ── Compute derived values ─────────────────────────────────────
    const currentStory = useMemo<SocialStorySchema>(() => ({
        ...originalStory,
        pages: history.map(ph => ph.states[ph.index]),
    }), [originalStory, history]);

    const originalPages = useMemo(
        () => history.map(ph => ph.states[0]),
        [history],
    );

    const totalChangeCount = useMemo(
        () => history.reduce((sum, ph) => sum + ph.index, 0),
        [history],
    );

    // Hooks
    const { evaluate, cancel, data: metrics, isPending, isError, error } = useStoryEvaluation();
    useImageGeneration(story, generateImages);

    // ── Auto-save when image generation completes ──────────────────
    const lastSavedImagePaths = useRef<Record<number, string>>({});

    useEffect(() => {
        const state = useSocialStoryStore.getState();
        const currentStory: SocialStorySchema = {
            ...state.originalStory,
            pages: state.history.map(ph => ph.states[ph.index]),
        };

        const changedPages = currentStory.pages
            .map((page, index) => ({ index, imagePath: page.image_path }))
            .filter(({ index, imagePath }) =>
                imagePath && lastSavedImagePaths.current[index] !== imagePath
            );

        if (changedPages.length > 0) {
            changedPages.forEach(({ index, imagePath }) => {
                lastSavedImagePaths.current[index] = imagePath ?? "";
            });
            autoSaveAction(currentStory).catch(err => {
                console.error('Auto-save failed:', err);
            });
        }
    }, [history, autoSaveAction]);

    // Auto-evaluate when entering confirmed phase
    useEffect(() => {
        if (phase === 'confirmed') {
            evaluate(currentStory);
        }
    }, [phase]); // eslint-disable-line react-hooks/exhaustive-deps

    const originalStoryForSummary: SocialStorySchema = { ...story, pages: originalPages };

    return (
        <>
            <SocialStoryViewer autoSaveAction={autoSaveAction} />
            {phase === 'confirmed' ? (
                <div className="col-span-2 w-full flex gap-3 flex-col">
                    <SocialStoryEvaluator
                        metrics={metrics}
                        isLoading={isPending}
                        isError={isError}
                        error={error}
                        onEvaluate={() => evaluate(currentStory)}
                        onCancel={cancel}
                    />
                    <SocialStoryEditSummary
                        originalStory={originalStoryForSummary}
                        currentStory={currentStory}
                        totalChangeCount={totalChangeCount}
                    />
                    <SocialStoryActions
                        onContinueEdit={() => useSocialStoryStore.getState().resetToEditing()}
                        onDiscard={discardAction}
                        onSaveStory={() => publishAction(currentStory)}
                    />
                </div>
            ) : (
                currentStory.pages[activePage] ? (
                    <PageReadabilityEvaluator page={currentStory.pages[activePage]} />
                ) : null
            )}
        </>
    );
}
