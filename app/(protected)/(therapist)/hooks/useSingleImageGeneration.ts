import { useCallback, useRef } from 'react';
import { useSocialStoryStore } from '../stores/useSocialStoryStore';

export function useSingleImageGeneration(pageIndex: number) {
    const setPageImage = useSocialStoryStore(s => s.setPageImage);
    const abortRef = useRef<AbortController | null>(null);

    const generate = useCallback(async (prompt: string) => {
        abortRef.current?.abort();
        const controller = new AbortController();
        abortRef.current = controller;

        try {
            const response = await fetch('/api/generate-image', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ prompt }),
                signal: controller.signal,
            });
            const blob = await response.blob();
            const imageUrl = URL.createObjectURL(blob);
            setPageImage(pageIndex, imageUrl);
        } catch (err) {
            if ((err as Error).name !== 'AbortError') {
                console.error('Image generation failed:', err);
            }
        }
    }, [pageIndex, setPageImage]);

    const cancel = useCallback(() => {
        abortRef.current?.abort();
    }, []);

    return { generate, cancel };
}
