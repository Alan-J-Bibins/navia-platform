import { create } from 'zustand';

export type SentenceType =
    | 'Descriptive'
    | 'Perspective'
    | 'Affirming'
    | 'Coaching'
    | 'Modified By User';

export type SentenceItem = {
    id: number;
    text: string;
    type: SentenceType;
};

export type StoryPage = {
    page_number: number;
    sentences: SentenceItem[];
    image_src: string | null;
};

export type StorySchema = {
    title: string;
    pages: StoryPage[];
    target_age: number;
};

export type PageVisualPrompt = {
    page_number: number;
    visual_description: string;
};

interface SocialStoryGenerationState {
    storySchema: StorySchema | null;

    isGenerating: boolean;
    status: string;
    error: string;

    setStorySchema: (data: StorySchema) => void;
    updatePageImage: (page_number: number, image_src: string) => void;
    updateSentence: (
        data: string,
        page_number: number,
        sentence_id: number,
    ) => void;

    setStatus: (data: string) => void;
    setError: (data: string) => void;

    setIsGenerating: (data: boolean) => void;
    clearState: () => void;
}

export const useSocialStoryGenerationState = create<SocialStoryGenerationState>(
    (set) => ({
        storySchema: null,
        status: '',
        error: '',
        isGenerating: false,

        setStorySchema: (data: StorySchema) =>
            set({
                storySchema: data,
            }),

        updatePageImage: (page_number: number, image_src: string) =>
            set((state) => ({
                storySchema: state.storySchema
                    ? {
                          ...state.storySchema,
                          pages: state.storySchema.pages.map((page) =>
                              page.page_number === page_number
                                  ? { ...page, image_src }
                                  : page,
                          ),
                      }
                    : null,
            })),

        updateSentence: (
            data: string,
            page_number: number,
            sentence_id: number,
        ) =>
            set((state) => ({
                storySchema: state.storySchema
                    ? {
                          ...state.storySchema,
                          pages: state.storySchema.pages.map((page) =>
                              page.page_number === page_number
                                  ? {
                                        ...page,
                                        sentences: page.sentences.map(
                                            (sentence) =>
                                                sentence.id === sentence_id
                                                    ? {
                                                          ...sentence,
                                                          text: data,
                                                          type: 'Modified By User',
                                                      }
                                                    : sentence,
                                        ),
                                    }
                                  : page,
                          ),
                      }
                    : null,
            })),

        setStatus: (data: string) =>
            set({
                status: data,
            }),

        setError: (data: string) =>
            set({
                error: data,
            }),

        setIsGenerating: (data: boolean) =>
            set({
                isGenerating: data,
            }),

        clearState: () =>
            set({
                storySchema: null,
                status: '',
                error: '',
                isGenerating: false,
            }),
    }),
);
