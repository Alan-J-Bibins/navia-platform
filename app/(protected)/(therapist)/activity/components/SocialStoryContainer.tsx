'use client';
import { useReducer, useCallback, useState } from 'react';
import { SocialStorySchema, StoryPage } from './SocialStoryGenerator';
import SocialStoryViewer from './SocialStoryViewer';
import PageReadabilityEvaluator from './PageReadabilityEvaluator';
import SocialStoryEvaluator from './SocialStoryEvaluator';
import SocialStoryEditSummary from './SocialStoryEditSummary';
import SocialStoryActions from './SocialStoryActions';

// ── Per-page Undo/Redo state ──────────────────────────────────────
interface PageHistory {
    states: StoryPage[];
    index: number;
}

interface StoryHistoryState {
    pages: PageHistory[];
}

type StoryHistoryAction =
    | { type: 'EDIT'; pageIndex: number; sentenceId: number; newText: string }
    | { type: 'UNDO'; pageIndex: number }
    | { type: 'REDO'; pageIndex: number }
    | { type: 'CLEAR_ALL' };

function storyHistoryReducer(
    state: StoryHistoryState,
    action: StoryHistoryAction,
): StoryHistoryState {
    switch (action.type) {
        case 'EDIT': {
            const pageHistory = state.pages[action.pageIndex];
            const currentState = pageHistory.states[pageHistory.index];
            const nextState = structuredClone(currentState) as StoryPage;
            const sentence = nextState.sentences.find(
                (s) => s.id === action.sentenceId,
            );
            if (sentence) {
                sentence.text = action.newText;
            }
            const truncated = pageHistory.states.slice(
                0,
                pageHistory.index + 1,
            );
            truncated.push(nextState);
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
        (pageIndex: number, sentenceId: number, newText: string) => {
            dispatch({ type: 'EDIT', pageIndex, sentenceId, newText });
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
                    <SocialStoryEvaluator story={story} />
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
