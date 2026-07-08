export type SentenceItem = {
    id: number;
    text: string;
}

export type StoryPage = {
    page_number: number;
    sentences: SentenceItem[];
    visual_prompt: string;
    image_path?: string;
}

export type SocialStorySchema = {
    title: string;
    pages: StoryPage[];
    target_age: number;
    metadata?: SocialStoryMetadata
}

export type SocialStoryMetadata = {
    target_age: number;
    target_gender?: "male" | "female";
    functional_word_range?: string;
    verbal_ability?: string;
    triggers?: Record<string, string>
    nationality?: string;
    style_prompt?: string;
}
