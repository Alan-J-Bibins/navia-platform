import { useEffect, useRef } from 'react';
import { toast } from 'sonner';
import { SocialStorySchema } from '@/app/(protected)/types';
import { useSocialStoryStore } from '../stores/useSocialStoryStore';

export function useImageGeneration(story: SocialStorySchema, enabled: boolean) {
    const setPageImage = useSocialStoryStore(s => s.setPageImage);
    const hasStarted = useRef(false);

    useEffect(() => {
        if (!enabled || hasStarted.current) return;
        hasStarted.current = true;

        const controller = new AbortController();

        const stream = async () => {
            try {
                toast.info('Initiating image generation pipeline');

                // Route through a Next.js route handler instead of hitting localhost:8000 directly
                const response = await fetch('/api/generate-story-images', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ story }),
                    signal: controller.signal,
                });

                if (!response.body) return;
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

                            if (data.type === 'image') {
                                setPageImage(data.page, data.url);
                                toast.success(`Image generated for page ${data.page + 1}`);
                            } else if (data.type === 'status') {
                                toast.info(data.message);
                            } else if (data.type === 'image_error') {
                                toast.error(`Image error for page ${data.page + 1}: ${data.message}`);
                            }
                        } catch (e) {
                            console.error('Failed to parse image SSE event', e);
                        }
                    }
                }
            } catch (err) {
                if ((err as Error).name !== 'AbortError') {
                    console.error('Image generation failed:', err);
                }
            }
        };

        stream();
        return () => controller.abort();
    }, [enabled]); // intentional: only run once when enabled
}
