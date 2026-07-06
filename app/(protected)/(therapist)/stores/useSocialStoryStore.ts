import { create } from 'zustand';
import { SocialStorySchema, StoryPage, SentenceItem } from '@/app/(protected)/types';

// ── Types ──────────────────────────────────────────────────────────
type Phase = 'editing' | 'confirmed';

interface PageHistory {
    states: StoryPage[];
    index: number;
}

interface SocialStoryState {
    // Core
    originalStory: SocialStorySchema;
    history: PageHistory[];
    activePage: number;
    phase: Phase;

    // ── Derived getters ────────────────────────────────────────────
    getCurrentPages: () => StoryPage[];
    getCurrentStory: () => SocialStorySchema;
    getOriginalPages: () => StoryPage[];
    getCanUndo: () => boolean;
    getCanRedo: () => boolean;
    getTotalChangeCount: () => number;
    getPageChangeCounts: () => number[];

    // ── Actions ────────────────────────────────────────────────────
    setActivePage: (page: number) => void;
    setPhase: (phase: Phase) => void;
    editPage: (pageIndex: number, newText: string) => void;
    undo: (pageIndex: number) => void;
    redo: (pageIndex: number) => void;
    clearAll: () => void;
    setPageImage: (pageIndex: number, imagePath: string) => void;
    resetToEditing: () => void;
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
export const useSocialStoryStore = create<SocialStoryState>((set, get) => ({
    originalStory: { title: '', pages: [], target_age: 0 },
    history: [],
    activePage: 0,
    phase: 'editing',

    // ── Derived ────────────────────────────────────────────────────
    getCurrentPages: () => get().history.map(ph => ph.states[ph.index]),

    getCurrentStory: () => ({
        ...get().originalStory,
        pages: get().history.map(ph => ph.states[ph.index]),
    }),

    getOriginalPages: () => get().history.map(ph => ph.states[0]),

    getCanUndo: () => {
        const { history, activePage } = get();
        return history[activePage].index > 0;
    },

    getCanRedo: () => {
        const { history, activePage } = get();
        const ph = history[activePage];
        return ph.index < ph.states.length - 1;
    },

    getTotalChangeCount: () =>
        get().history.reduce((sum, ph) => sum + ph.index, 0),

    getPageChangeCounts: () => get().history.map(ph => ph.index),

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
            const nextPage: StoryPage = { ...current, image_path: imagePath };

            const truncated = pageHistory.states.slice(0, pageHistory.index + 1);
            truncated.push(nextPage);

            const newHistory = [...state.history];
            newHistory[pageIndex] = { states: truncated, index: truncated.length - 1 };
            return { history: newHistory };
        }),
}));

export function initStoryStore(story: SocialStorySchema) {
    useSocialStoryStore.setState({
        originalStory: story,
        history: story.pages.map(page => ({ states: [page], index: 0 })),
        activePage: 0,
        phase: 'editing',
    });
}
