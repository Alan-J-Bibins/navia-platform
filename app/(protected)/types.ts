export interface SentenceItem {
    id: number;
    text: string;
}

export interface StoryPage {
    page_number: number;
    sentences: SentenceItem[];
    visual_prompt?: string;
    image_path?: string;
}

export interface SocialStorySchema {
    title: string;
    pages: StoryPage[];
    target_age: number;
}
