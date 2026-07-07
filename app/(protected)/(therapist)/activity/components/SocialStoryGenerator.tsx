'use client';
import { useEffect, useRef, useState } from 'react';
import { useAppForm } from '@/lib/form';
import { LearnerWithUser, createActivity } from '../../actions';
import { Button } from '@base-ui/react';
import { SparkleIcon, CircleNotchIcon } from '@phosphor-icons/react';
import { useRouter } from 'next/navigation';
import { SocialStorySchema } from '@/app/(protected)/types';

export default function SocialStoryGenerator({
    learnerData,
}: {
    learnerData: LearnerWithUser;
}) {
    const [isLoading, setIsLoading] = useState(false);
    const [statusMessage, setStatusMessage] = useState('');
    const [error, setError] = useState<string | null>(null);
    const router = useRouter();
    const abortController = useRef<AbortController | null>(null);

    const form = useAppForm({
        defaultValues: {
            prompt: '',
            generateImages: true,
        },
        onSubmit: async ({ value }) => {
            if (!value.prompt.trim()) return;

            setIsLoading(true);
            setStatusMessage('Connecting to generation engine...');
            setError(null);

            try {
                const profilePayload = {
                    therapistId: learnerData.userId || '',
                    learnerId: learnerData.id,
                    name: learnerData.user?.name || 'Learner',
                    age: learnerData.age,
                    gender: learnerData.gender, // 'male' | 'female' -> maps to GenderEnum
                    nationality: learnerData.nationality,
                    avatar: learnerData.user?.image || null,

                    // Pydantic expects lists for these array configurations
                    primaryLanguage: [learnerData.primaryLanguage],
                    secondaryLanguage: learnerData.secondaryLanguage
                        ? [learnerData.secondaryLanguage]
                        : [],

                    // Complex profiles stored as jsonb match nicely to Record<string, string>
                    sensoryProfile:
                        (learnerData.sensoryProfile as Record<
                            string,
                            string
                        >) || {},
                    sensoryPreferences:
                        (learnerData.sensoryPreferences as Record<
                            string,
                            string
                        >) || {},
                    sensoryTriggers:
                        (learnerData.sensoryTriggers as Record<
                            string,
                            string
                        >) || {},

                    // Profile mappings
                    verbalAbility: learnerData.verbalAbility, // matching string values
                    functionalWordRange: learnerData.functionalWordRange,
                    communicationModality: [], // Default to empty array if not tracking yet

                    familyMembers: [],
                    caregivers: [],
                    interests: [],
                    reinforcers: [],
                    preferredFoods: [],
                    preferredActivities: [],
                    primaryEnvironment: [],
                    secondaryEnvironment: [],
                };

                abortController.current = new AbortController();

                const response = await fetch(
                    'http://localhost:8000/activity/social_story/',
                    {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({
                            situation: value.prompt,
                            generate_images: false,
                            profile: profilePayload,
                        }),
                    },
                );

                if (!response.ok) {
                    throw new Error(
                        `Server returned HTTP status code ${response.status}`,
                    );
                }

                if (!response.body) {
                    throw new Error('Readable stream is unsupported or empty.');
                }

                const reader = response.body.getReader();
                const decoder = new TextDecoder('utf-8');
                let streamBuffer = '';
                let generatedStory: SocialStorySchema | null = null;

                while (true) {
                    const { value, done } = await reader.read();
                    if (done) break;

                    streamBuffer += decoder.decode(value, { stream: true });
                    const packets = streamBuffer.split('\n\n');
                    streamBuffer = packets.pop() || '';

                    for (const packet of packets) {
                        const cleanLine = packet.trim();
                        if (!cleanLine.startsWith('data: ')) continue;

                        try {
                            const rawData = JSON.parse(
                                cleanLine.replace(/^data:\s*/, ''),
                            );

                            if (rawData.type === 'status') {
                                setStatusMessage(rawData.message);
                            } else if (rawData.type === 'story') {
                                const parsed = JSON.parse(rawData.data);
                                generatedStory = {
                                    ...parsed,
                                    metadata: {
                                        target_age: learnerData.age,
                                        functional_word_range: learnerData.functionalWordRange,
                                        verbal_ability: learnerData.verbalAbility ?? undefined,
                                        triggers: (learnerData.sensoryTriggers as Record<string, string>) ?? undefined,
                                        nationality: learnerData.nationality,
                                    },
                                };
                            } else if (rawData.type === 'error') {
                                setError(
                                    rawData.message ||
                                    'An error occurred during generation.',
                                );
                            }
                        } catch (e) {
                            console.error(
                                'Failed parsing SSE event payload stream packet',
                                e,
                            );
                        }
                    }
                }

                // Save the story to the database
                if (generatedStory) {
                    setStatusMessage('Saving story to database...');
                    const activity = await createActivity(
                        generatedStory.title,
                        generatedStory,
                    );
                    router.push(`/activity/${activity.id}?generateImages=${value.generateImages}`);
                }
            } catch (err: unknown) {
                setError(
                    err instanceof Error
                        ? err.message
                        : 'Network request failure encountered.',
                );
            } finally {
                setIsLoading(false);
                setStatusMessage('');
            }
        },
    });

    useEffect(() => {
        return () => {
            abortController.current?.abort();
        };
    }, []);

    return (
        <div className="flex flex-col gap-4 w-full">
            <div className="bg-merino-100 p-3 flex flex-col gap-3 rounded-2xl border border-merino-300">
                <h1 className="text-everglade-600 text-sm font-medium tracking-wide uppercase">
                    Story Generator
                </h1>
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        form.handleSubmit();
                    }}
                    className="flex flex-col items-start gap-2"
                >
                    <form.AppField name="prompt">
                        {(field) => (
                            <field.AppInput
                                label="Scenario / Situation"
                                placeholder="e.g., Sitting safely on the bus, washing hands before dinner..."
                                disabled={isLoading}
                            />
                        )}
                    </form.AppField>

                    <form.AppField name='generateImages'>
                        {(field) => (
                            <field.AppCheckbox label='Generate Images?' />
                        )}
                    </form.AppField>
                    <Button
                        className="button-primary flex items-center justify-center gap-1 disabled:opacity-60 w-full"
                        type="submit"
                        disabled={isLoading}
                    >
                        <SparkleIcon size={20} />
                        Generate
                    </Button>
                </form>
                {isLoading && (
                    <div className="flex items-center gap-3 p-3  border border-merino-300 rounded-2xl text-mineshaft-600">
                        <CircleNotchIcon
                            size={22}
                            className="animate-spin text-everglade-600"
                        />
                        <span className="text-sm font-medium">
                            {statusMessage}
                        </span>
                    </div>
                )}

                {error && (
                    <div className="p-3 bg-red-50 border border-red-300 rounded-2xl text-red-700 text-sm">
                        <p className="font-semibold">Generation Halted</p>
                        <p className="opacity-90">{error}</p>
                    </div>
                )}

                {isLoading && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/90 backdrop-blur-sm">
                        <div className="flex flex-col items-center gap-4">
                            <CircleNotchIcon
                                size={48}
                                className="animate-spin text-everglade-600"
                            />
                            <p className="text-sm font-medium text-mineshaft-600">
                                {statusMessage}
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
