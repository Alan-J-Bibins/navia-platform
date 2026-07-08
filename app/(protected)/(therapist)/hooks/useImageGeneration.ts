import { useEffect, useRef } from 'react';
import { toast } from 'sonner';
import { SocialStorySchema } from '@/app/(protected)/types';
import { useSocialStoryStore } from '../stores/useSocialStoryStore';

interface QueueItem {
    pageIndex: number;
    prompt: string;
}

export function useImageGeneration(story: SocialStorySchema, enabled: boolean) {
    const setPageImage = useSocialStoryStore(s => s.setPageImage);
    const setImageProgress = useSocialStoryStore(s => s.setImageProgress);
    const hasStarted = useRef(false);
    const stylePrompt = story.metadata?.style_prompt;

    useEffect(() => {
        if (!enabled || hasStarted.current) return;
        hasStarted.current = true;

        const controller = new AbortController();

        const runQueue = async () => {
            // 1. Build queue from pages missing images
            const queue: QueueItem[] = story.pages
                .map((page, index) => ({
                    pageIndex: index,
                    prompt: page.visual_prompt,
                }))
                .filter((_, index) => !story.pages[index].image_path);

            if (queue.length === 0) return;

            toast.info(`Queuing ${queue.length} image${queue.length > 1 ? 's' : ''} for generation`);

            // 2. Process sequentially
            for (const item of queue) {
                if (controller.signal.aborted) break;

                setImageProgress(item.pageIndex, {
                    status: 'generating',
                    message: 'Queuing...',
                    percent: 0,
                });

                try {
                    const response = await fetch('/api/generate-image', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ prompt: item.prompt + '\n\n' + stylePrompt }),
                        signal: controller.signal,
                    });

                    if (!response.body) throw new Error('No response body');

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
                                        setImageProgress(item.pageIndex, {
                                            status: 'generating',
                                            message: data.message,
                                        });
                                        break;
                                    case 'progress':
                                        setImageProgress(item.pageIndex, {
                                            status: 'generating',
                                            message: data.message,
                                            percent: data.percent ?? 0,
                                        });
                                        break;
                                    case 'image':
                                        setPageImage(item.pageIndex, data.url);
                                        setImageProgress(item.pageIndex, {
                                            status: 'complete',
                                            message: 'Image generated',
                                            percent: 100,
                                        });
                                        toast.success(`Image generated for page ${item.pageIndex + 1}`);
                                        break;
                                    case 'error':
                                        setImageProgress(item.pageIndex, {
                                            status: 'error',
                                            message: data.message,
                                        });
                                        toast.error(`Image error for page ${item.pageIndex + 1}: ${data.message}`);
                                        break;
                                }
                            } catch (e) {
                                console.error('Failed to parse SSE event', e);
                            }
                        }
                    }
                } catch (err) {
                    if ((err as Error).name !== 'AbortError') {
                        setImageProgress(item.pageIndex, {
                            status: 'error',
                            message: (err as Error).message || 'Generation failed',
                        });
                        console.error(`Image generation failed for page ${item.pageIndex + 1}:`, err);
                    }
                } finally {
                    const url = new URL(window.location.href);
                    url.searchParams.delete('generateImages');
                    window.history.replaceState({}, '', url.toString());
                }
            }
        };

        runQueue();
        return () => controller.abort();
    }, [enabled]); // intentional: only run once
}
