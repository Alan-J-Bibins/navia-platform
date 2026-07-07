import { useCallback, useRef } from 'react';
import { useSocialStoryStore } from '../stores/useSocialStoryStore';

export function useSingleImageGeneration(pageIndex: number) {
    const setPageImage = useSocialStoryStore(s => s.setPageImage);
    const setImageProgress = useSocialStoryStore(s => s.setImageProgress);
    const clearImageProgress = useSocialStoryStore(s => s.clearImageProgress);
    const abortRef = useRef<AbortController | null>(null);

    const generate = useCallback(async (prompt: string) => {
        abortRef.current?.abort();
        const controller = new AbortController();
        abortRef.current = controller;

        // Initialize progress
        setImageProgress(pageIndex, { status: 'generating', message: 'Queuing...', percent: 0 });

        try {
            const response = await fetch('/api/generate-image', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ prompt }),
                signal: controller.signal,
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({ error: 'Generation failed' }));
                throw new Error(errorData.error || `Generation failed: ${response.statusText}`);
            }

            if (!response.body) {
                throw new Error('No response body');
            }

            const reader = response.body.getReader();
            const decoder = new TextDecoder('utf-8');
            let buffer = '';

            while (true) {
                const { value, done } = await reader.read();
                if (done) break;

                buffer += decoder.decode(value, { stream: true });
                const packets = buffer.split('\n\n');
                buffer = packets.pop() || '';

                for (const packet of packets) {
                    const cleanLine = packet.trim();
                    if (!cleanLine.startsWith('data: ')) continue;

                    try {
                        const data = JSON.parse(cleanLine.replace(/^data:\s*/, ''));

                        switch (data.type) {
                            case 'status':
                                setImageProgress(pageIndex, {
                                    status: 'generating',
                                    message: data.message,
                                });
                                break;

                            case 'progress':
                                setImageProgress(pageIndex, {
                                    status: 'generating',
                                    message: data.message,
                                    percent: data.percent ?? 0,
                                });
                                break;

                            case 'image':
                                // Image URL from backend (relative path like /outputs/filename.png)
                                const imageUrl = data.url;
                                setPageImage(pageIndex, imageUrl);
                                setImageProgress(pageIndex, {
                                    status: 'complete',
                                    message: 'Image generated',
                                    percent: 100,
                                });
                                break;

                            case 'error':
                                setImageProgress(pageIndex, {
                                    status: 'error',
                                    message: data.message,
                                });
                                break;

                            case 'complete':
                                // Stream finished
                                break;
                        }
                    } catch (e) {
                        console.error('Failed to parse SSE event', e);
                    }
                }
            }
        } catch (err) {
            if ((err as Error).name !== 'AbortError') {
                setImageProgress(pageIndex, {
                    status: 'error',
                    message: (err as Error).message || 'Generation failed',
                });
            }
        }
    }, [pageIndex, setPageImage, setImageProgress]);

    const cancel = useCallback(() => {
        abortRef.current?.abort();
        clearImageProgress(pageIndex);
    }, [pageIndex, clearImageProgress]);

    return { generate, cancel };
}
