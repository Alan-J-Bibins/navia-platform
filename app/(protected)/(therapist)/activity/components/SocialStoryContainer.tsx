'use client';
import { useReducer, useCallback, useState, useEffect, useRef } from 'react';
import { SocialStorySchema, StoryPage } from './SocialStoryGenerator';
import SocialStoryViewer from './SocialStoryViewer';
import PageReadabilityEvaluator from './PageReadabilityEvaluator';
import SocialStoryEditSummary from './SocialStoryEditSummary';
import SocialStoryActions from './SocialStoryActions';
import SocialStoryEvaluator from './SocialStoryEvaluator';
import { EvaluationMetrics } from '../../types';
import { useMutation } from '@tanstack/react-query';

// ── Per-page Undo/Redo state ──────────────────────────────────────
interface PageHistory {
    states: StoryPage[];
    index: number;
}

interface StoryHistoryState {
    pages: PageHistory[];
}

type StoryHistoryAction =
    | { type: 'EDIT_PAGE'; pageIndex: number; newText: string }
    | { type: 'UNDO'; pageIndex: number }
    | { type: 'REDO'; pageIndex: number }
    | { type: 'CLEAR_ALL' };

function storyHistoryReducer(
    state: StoryHistoryState,
    action: StoryHistoryAction,
): StoryHistoryState {
    switch (action.type) {
        case 'EDIT_PAGE': {
            const pageHistory = state.pages[action.pageIndex];
            const currentState = pageHistory.states[pageHistory.index];
            const nextPage = structuredClone(currentState) as StoryPage;

            // Split the new text into sentences
            const newSentences = action.newText
                .split(/(?<=[.!?])\s+/)
                .map(s => s.trim())
                .filter(s => s.length > 0);

            // Reconcile sentences with existing IDs
            const maxId = Math.max(...nextPage.sentences.map(s => s.id), 0);
            let nextId = maxId + 1;

            nextPage.sentences = newSentences.map((text, index) => {
                // Try to match with existing sentence
                const existing = nextPage.sentences[index];
                if (existing && existing.text === text) {
                    return existing; // Keep same ID if text unchanged
                }
                // Create new sentence with new ID
                return { id: nextId++, text };
            });

            const truncated = pageHistory.states.slice(0, pageHistory.index + 1);
            truncated.push(nextPage);

            const newPages = [...state.pages];
            newPages[action.pageIndex] = {
                states: truncated,
                index: truncated.length - 1,
            };
            return { pages: newPages };
        }
        case 'UNDO': {
            const pageHistory = state.pages[action.pageIndex];
            if (pageHistory.index <= 0) return state;
            const newPages = [...state.pages];
            newPages[action.pageIndex] = {
                ...pageHistory,
                index: pageHistory.index - 1,
            };
            return { pages: newPages };
        }
        case 'REDO': {
            const pageHistory = state.pages[action.pageIndex];
            if (pageHistory.index >= pageHistory.states.length - 1)
                return state;
            const newPages = [...state.pages];
            newPages[action.pageIndex] = {
                ...pageHistory,
                index: pageHistory.index + 1,
            };
            return { pages: newPages };
        }
        case 'CLEAR_ALL': {
            const newPages = state.pages.map((ph) => ({
                states: [ph.states[0]],
                index: 0,
            }));
            return { pages: newPages };
        }
        default:
            return state;
    }
}

export default function SocialStoryContainer({
    story,
    discardAction,
    publishAction,
}: {
    story: SocialStorySchema;
    discardAction: () => Promise<void>;
    publishAction: (story: SocialStorySchema) => Promise<void>;
}) {
    const [activePage, setActivePage] = useState(0);
    const [isConfirmed, setIsConfirmed] = useState<boolean>(false);
    const abortControllerRef = useRef<AbortController | null>(null);

    const [state, dispatch] = useReducer(storyHistoryReducer, {
        pages: story.pages.map((page) => ({
            states: [page],
            index: 0,
        })),
    });

    const currentStory: SocialStorySchema = {
        ...story,
        pages: state.pages.map((ph) => ph.states[ph.index]),
    };

    const originalStory: SocialStorySchema = {
        ...story,
        pages: state.pages.map((ph) => ph.states[0]),
    };

    const currentPageHistory = state.pages[activePage];
    const canUndo = currentPageHistory.index > 0;
    const canRedo =
        currentPageHistory.index < currentPageHistory.states.length - 1;
    const hasHistory = canUndo || canRedo;

    const totalChangeCount = state.pages.reduce((sum, ph) => sum + ph.index, 0);
    const pageChangeCounts = state.pages.map((ph) => ph.index);

    const handleEdit = useCallback(
        (pageIndex: number, newText: string) => {
            dispatch({ type: 'EDIT_PAGE', pageIndex, newText });
        },
        [],
    );

    const handleUndo = useCallback((pageIndex: number) => {
        dispatch({ type: 'UNDO', pageIndex });
    }, []);

    const handleRedo = useCallback((pageIndex: number) => {
        dispatch({ type: 'REDO', pageIndex });
    }, []);

    const handleClearAll = useCallback(() => {
        dispatch({ type: 'CLEAR_ALL' });
    }, []);

    const handleContinueEdit = useCallback(() => {
        setIsConfirmed(false);
        setActivePage(0);
    }, []);

    const evaluateMutation = useMutation({
        mutationFn: async ({ story, signal }: { story: SocialStorySchema; signal?: AbortSignal }) => {
            const response = await fetch('/api/evaluate-social-story', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ story }),
                signal,
            });

            // Check content type before parsing
            const contentType = response.headers.get('content-type');
            if (!contentType || !contentType.includes('application/json')) {
                const text = await response.text();
                console.error('Non-JSON response:', text);
                throw new Error(`Server returned non-JSON response: ${response.status}`);
            }

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Evaluation failed');
            }

            return data;
        },
    });

    const handleEvaluate = useCallback(() => {
        // Cancel any existing request
        if (abortControllerRef.current) {
            abortControllerRef.current.abort();
        }

        // Create new abort controller
        const controller = new AbortController();
        abortControllerRef.current = controller;

        evaluateMutation.mutate({
            story: currentStory,
            signal: controller.signal,
        });
    }, [currentStory, evaluateMutation]);

    const handleCancel = useCallback(() => {
        if (abortControllerRef.current) {
            abortControllerRef.current.abort();
            abortControllerRef.current = null;
        }
    }, []);

    useEffect(() => {
        if (isConfirmed) {
            handleEvaluate();
        }
    }, [isConfirmed]);

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            if (abortControllerRef.current) {
                abortControllerRef.current.abort();
            }
        };
    }, []);


    return (
        <>
            <SocialStoryViewer
                story={currentStory}
                originalStory={originalStory}
                activePage={activePage}
                setActivePage={setActivePage}
                onEdit={handleEdit}
                onUndo={handleUndo}
                onRedo={handleRedo}
                onClearAll={handleClearAll}
                canUndo={canUndo}
                canRedo={canRedo}
                hasHistory={hasHistory}
                totalChangeCount={totalChangeCount}
                pageChangeCounts={pageChangeCounts}
                isConfirmed={isConfirmed}
                setIsConfirmed={(value: boolean) => setIsConfirmed(value)}
            />
            {isConfirmed ? (
                <div className="col-span-2 w-full flex gap-3 flex-col">
                    {/* <SocialStoryEvaluator story={story} /> */}
                    <SocialStoryEvaluator
                        metrics={evaluateMutation.data}
                        isLoading={evaluateMutation.isPending}
                        isError={evaluateMutation.isError}
                        error={evaluateMutation.error}
                        onEvaluate={handleEvaluate}
                        onCancel={handleCancel}
                    />
                    <SocialStoryEditSummary
                        originalStory={originalStory}
                        currentStory={currentStory}
                        totalChangeCount={totalChangeCount}
                    />
                    <SocialStoryActions
                        onContinueEdit={handleContinueEdit}
                        onDiscard={discardAction}
                        onSaveStory={() => publishAction(currentStory)}
                    />
                </div>
            ) : (
                <PageReadabilityEvaluator
                    page={currentStory.pages[activePage]}
                />
            )}
        </>
    );
}
