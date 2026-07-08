import { create } from 'zustand';
import { SocialStorySchema, StoryPage, SentenceItem } from '@/app/(protected)/types';

// ── Types ──────────────────────────────────────────────────────────
type Phase = 'editing' | 'confirmed';

interface ImageGenerationProgress {
    status: 'idle' | 'generating' | 'complete' | 'error';
    message: string;
    percent: number;
}

interface PageHistory {
    states: StoryPage[];
    index: number;
}

interface SocialStoryState {
    // Core state only
    originalStory: SocialStorySchema;
    history: PageHistory[];
    activePage: number;
    phase: Phase;
    imageProgress: Record<number, ImageGenerationProgress>;

    // Actions only (no getters)
    setActivePage: (page: number) => void;
    setPhase: (phase: Phase) => void;
    editPage: (pageIndex: number, newText: string) => void;
    undo: (pageIndex: number) => void;
    redo: (pageIndex: number) => void;
    clearAll: () => void;
    setPageImage: (pageIndex: number, imagePath: string) => void;
    clearPageImage: (pageIndex: number) => void;
    resetToEditing: () => void;
    setImageProgress: (pageIndex: number, progress: Partial<ImageGenerationProgress>) => void;
    clearImageProgress: (pageIndex: number) => void;
    setPageVisualPrompt: (pageIndex: number, prompt: string) => void;
    setStylePrompt: (prompt: string) => void;
}

// ── Helpers ────────────────────────────────────────────────────────
function reconcileSentences(
    existing: SentenceItem[],
    newText: string,
): SentenceItem[] {
    const newSentences = newText
        .split(/(?<=[.!?])\s+/)
        .map(s => s.trim())
        .filter(s => s.length > 0);

    const maxId = Math.max(...existing.map(s => s.id), 0);
    let nextId = maxId + 1;

    return newSentences.map((text, index) => {
        const prev = existing[index];
        if (prev && prev.text === text) return prev;
        return { id: nextId++, text };
    });
}

// ── Store ──────────────────────────────────────────────────────────
export const useSocialStoryStore = create<SocialStoryState>((set) => ({
    originalStory: { title: '', pages: [], target_age: 0, metadata: { target_age: 0 } },
    history: [],
    activePage: 0,
    phase: 'editing',
    imageProgress: {},

    // ── Actions ────────────────────────────────────────────────────
    setActivePage: (page) => set({ activePage: page }),

    setPhase: (phase) => set({ phase }),

    resetToEditing: () => set({ phase: 'editing', activePage: 0 }),

    editPage: (pageIndex, newText) =>
        set((state) => {
            const pageHistory = state.history[pageIndex];
            const current = pageHistory.states[pageHistory.index];
            const nextPage: StoryPage = {
                ...current,
                sentences: reconcileSentences(current.sentences, newText),
            };
            const truncated = pageHistory.states.slice(0, pageHistory.index + 1);
            truncated.push(nextPage);

            const newHistory = [...state.history];
            newHistory[pageIndex] = { states: truncated, index: truncated.length - 1 };
            return { history: newHistory };
        }),

    undo: (pageIndex) =>
        set((state) => {
            const ph = state.history[pageIndex];
            if (ph.index <= 0) return state;
            const newHistory = [...state.history];
            newHistory[pageIndex] = { ...ph, index: ph.index - 1 };
            return { history: newHistory };
        }),

    redo: (pageIndex) =>
        set((state) => {
            const ph = state.history[pageIndex];
            if (ph.index >= ph.states.length - 1) return state;
            const newHistory = [...state.history];
            newHistory[pageIndex] = { ...ph, index: ph.index + 1 };
            return { history: newHistory };
        }),

    clearAll: () =>
        set((state) => ({
            history: state.history.map(ph => ({ states: [ph.states[0]], index: 0 })),
        })),

    setPageImage: (pageIndex, imagePath) =>
        set((state) => {
            const pageHistory = state.history[pageIndex];
            const current = pageHistory.states[pageHistory.index];

            // Update the current page's image_path without creating a new history entry
            const updatedPage: StoryPage = { ...current, image_path: imagePath };

            // Replace the current state in the history (don't push a new one)
            const newStates = [...pageHistory.states];
            newStates[pageHistory.index] = updatedPage;

            const newHistory = [...state.history];
            newHistory[pageIndex] = { ...pageHistory, states: newStates };

            return { history: newHistory };
        }),

    clearPageImage: (pageIndex) =>
        set((state) => {
            const pageHistory = state.history[pageIndex];
            const current = pageHistory.states[pageHistory.index];

            // Update the current page's image_path without creating a new history entry
            const updatedPage: StoryPage = { ...current, image_path: "" };

            // Replace the current state in the history (don't push a new one)
            const newStates = [...pageHistory.states];
            newStates[pageHistory.index] = updatedPage;

            const newHistory = [...state.history];
            newHistory[pageIndex] = { ...pageHistory, states: newStates };

            return { history: newHistory };
        }),

    setImageProgress: (pageIndex, progress) =>
        set((state) => {
            const existing = state.imageProgress[pageIndex] || {
                status: 'idle' as const,
                message: '',
                percent: 0
            };
            return {
                imageProgress: {
                    ...state.imageProgress,
                    [pageIndex]: {
                        ...existing,
                        ...progress,
                    },
                },
            };
        }),

    clearImageProgress: (pageIndex) =>
        set((state) => {
            const { [pageIndex]: _, ...rest } = state.imageProgress;
            return { imageProgress: rest };
        }),

    setPageVisualPrompt: (pageIndex, prompt) =>
        set((state) => {
            const pageHistory = state.history[pageIndex];
            const current = pageHistory.states[pageHistory.index];
            const updatedPage: StoryPage = { ...current, visual_prompt: prompt };

            const newStates = [...pageHistory.states];
            newStates[pageHistory.index] = updatedPage;

            const newHistory = [...state.history];
            newHistory[pageIndex] = { ...pageHistory, states: newStates };

            return { history: newHistory };
        }),

    setStylePrompt: (prompt) =>
        set((state) => {
            const currentMetadata = state.originalStory.metadata ?? { target_age: 0 };
            return {
                originalStory: {
                    ...state.originalStory,
                    metadata: {
                        ...currentMetadata,
                        style_prompt: prompt,
                    },
                },
            };
        }),
}));

export function initStoryStore(story: SocialStorySchema) {
    useSocialStoryStore.setState({
        originalStory: story,
        history: story.pages.map(page => ({ states: [page], index: 0 })),
        activePage: 0,
        phase: 'editing',
        imageProgress: {},
    });
}
