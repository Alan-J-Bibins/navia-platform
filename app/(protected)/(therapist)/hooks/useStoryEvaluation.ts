import { useMutation } from '@tanstack/react-query';
import { useCallback, useRef, useEffect } from 'react';
import { SocialStorySchema } from '@/app/(protected)/types';

export function useStoryEvaluation() {
    const abortRef = useRef<AbortController | null>(null);

    const mutation = useMutation({
        mutationFn: async ({ story, signal }: { story: SocialStorySchema; signal?: AbortSignal }) => {
            const response = await fetch('/api/evaluate-social-story', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ story }),
                signal,
            });

            const contentType = response.headers.get('content-type');
            if (!contentType || !contentType.includes('application/json')) {
                const text = await response.text();
                throw new Error(`Server returned non-JSON response: ${response.status}`);
            }

            const data = await response.json();
            if (!response.ok) throw new Error(data.error || 'Evaluation failed');
            return data;
        },
    });

    const evaluate = useCallback(
        (story: SocialStorySchema) => {
            abortRef.current?.abort();
            const controller = new AbortController();
            abortRef.current = controller;
            mutation.mutate({ story, signal: controller.signal });
        },
        [mutation],
    );

    const cancel = useCallback(() => {
        abortRef.current?.abort();
        abortRef.current = null;
    }, []);

    useEffect(() => () => abortRef.current?.abort(), []);

    return { ...mutation, evaluate, cancel };
}
