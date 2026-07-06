'use client';
import { useEffect } from 'react';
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
    discardAction,
    publishAction,
}: {
    story: SocialStorySchema;
    generateImages: boolean;
    discardAction: () => Promise<void>;
    publishAction: (story: SocialStorySchema) => Promise<void>;
}) {
    // Seed the store once from server props
    useEffect(() => {
        initStoryStore(story);
    }, []); // eslint-disable-line react-hooks/exhaustive-deps

    // Read from store
    const phase = useSocialStoryStore(s => s.phase);
    const activePage = useSocialStoryStore(s => s.activePage);
    const currentStory = useSocialStoryStore(s => s.getCurrentStory());
    const originalPages = useSocialStoryStore(s => s.getOriginalPages());

    // Hooks
    const { evaluate, cancel, data: metrics, isPending, isError, error } = useStoryEvaluation();
    useImageGeneration(story, generateImages);

    // Auto-evaluate when entering confirmed phase
    useEffect(() => {
        if (phase === 'confirmed') {
            evaluate(currentStory);
        }
    }, [phase]); // eslint-disable-line react-hooks/exhaustive-deps

    const originalStory: SocialStorySchema = { ...story, pages: originalPages };

    return (
        <>
            <SocialStoryViewer />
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
                        originalStory={originalStory}
                        currentStory={currentStory}
                        totalChangeCount={useSocialStoryStore.getState().getTotalChangeCount()}
                    />
                    <SocialStoryActions
                        onContinueEdit={() => useSocialStoryStore.getState().resetToEditing()}
                        onDiscard={discardAction}
                        onSaveStory={() => publishAction(currentStory)}
                    />
                </div>
            ) : (
                <PageReadabilityEvaluator page={currentStory.pages[activePage]} />
            )}
        </>
    );
}
