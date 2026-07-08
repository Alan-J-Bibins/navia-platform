'use client';
import { Accordion, Button } from '@base-ui/react';
import { SocialStorySchema } from '@/app/(protected)/types';
import { CaretDownIcon, ExamIcon } from '@phosphor-icons/react';
import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import EvaluationCriteriaDialog from './EvaluationCriteriaDialog';
import { ReactNode, useState } from 'react';
import { EvaluationReportResponse } from '../../types';

export default function SocialStoryEvaluator({
    story,
}: {
    story: SocialStorySchema;
}) {
    const [toggleSection, setToggleSection] = useState(false);
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';


    const { mutate, data, isPending, error } = useMutation<
        EvaluationReportResponse,
        Error
    >({
        mutationFn: async () => {
            const params = new URLSearchParams({
                tier1_enabled: 'false',
                tier3_enabled: 'false',
            });
            const res = await fetch(
                `${apiUrl}/activity/social_story/evaluate?${params}`,
                {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ story: story }),
                },
            );

            if (!res.ok) throw new Error('Failed to evaluate story');
            return res.json();
        },
        onSuccess: (data) => {
            console.log(data);
            toast.success('Evaluated successfully');
        },
        onError: (error) => {
            toast.error(`Error: ${error.message}`);
        },
    });

    const handleJudgeStory = () => {
        setToggleSection(true);
        mutate();
    };

    return (
        <div
            className={`p-3 flex flex-col gap-3 rounded-2xl border-merino-300 bg-merino-100 border h-fit col-span-2`}
        >
            <h1 className="text-everglade-600 text-sm font-medium tracking-wide uppercase text-nowrap">
                Story Judge
            </h1>

            {toggleSection && data && (
                <div className="flex flex-col gap-3 h-full">
                    <Button className="button-primary w-full">
                        Re-evaluate
                    </Button>
                    <Accordion.Root
                        multiple
                        defaultValue={['identity']}
                        className={
                            'flex flex-col gap-3 [&_span]:text-gin-500 [&_span]:text-sm [&_span]:font-medium'
                        }
                    >
                        {data.tier1 && (
                            <TierAccordion label="Tier 1">
                                <p>
                                    Status:{' '}
                                    {data.tier1.tier1_passed
                                        ? 'Passed'
                                        : 'Failed'}
                                </p>
                                <p>Story Rating: {data.tier1.story_rating}</p>
                                {data.tier1.failure_reasons.length > 0 && (
                                    <ul className="text-red-600 text-xs">
                                        {data.tier1.failure_reasons.map(
                                            (reason, i) => (
                                                <li key={i}>• {reason}</li>
                                            ),
                                        )}
                                    </ul>
                                )}
                            </TierAccordion>
                        )}
                        {data.tier2 && (
                            <TierAccordion label="Tier 2">
                                <p>
                                    Status:{' '}
                                    {data.tier2.passed_all_guardrails
                                        ? 'Passed'
                                        : 'Failed'}
                                </p>
                                <p>
                                    Flesch-Kincaid Grade:{' '}
                                    {data.tier2.flesch_kincaid_grade}
                                </p>
                                <p>
                                    Max Sentence Length:{' '}
                                    {data.tier2.max_sentence_length}
                                </p>
                                {data.tier2.failure_reasons.length > 0 && (
                                    <ul className="text-red-600 text-xs">
                                        {data.tier2.failure_reasons.map(
                                            (reason, i) => (
                                                <li key={i}>• {reason}</li>
                                            ),
                                        )}
                                    </ul>
                                )}
                            </TierAccordion>
                        )}

                        {data.tier3 && (
                            <TierAccordion label="Tier 3">
                                <p>
                                    Status:{' '}
                                    {data.tier3.tier3_passed === null
                                        ? 'N/A'
                                        : data.tier3.tier3_passed
                                          ? '✓ Passed'
                                          : '✗ Failed'}
                                </p>
                                {data.tier3.qualitative_reviews && (
                                    <div className="text-xs space-y-1">
                                        <p>
                                            Goal Alignment:{' '}
                                            {
                                                data.tier3.qualitative_reviews
                                                    .goal_alignment
                                            }
                                            /5
                                        </p>
                                        <p>
                                            Structural Cohesion:{' '}
                                            {
                                                data.tier3.qualitative_reviews
                                                    .structural_cohesion
                                            }
                                            /5
                                        </p>
                                        <p>
                                            Literal Precision:{' '}
                                            {
                                                data.tier3.qualitative_reviews
                                                    .literal_precision
                                            }
                                            /5
                                        </p>
                                        <p>
                                            Social Rationale:{' '}
                                            {
                                                data.tier3.qualitative_reviews
                                                    .social_rationale
                                            }
                                            /5
                                        </p>
                                    </div>
                                )}
                                {data.tier3.constructive_feedback.length >
                                    0 && (
                                    <ul className="text-sm mt-2">
                                        {data.tier3.constructive_feedback.map(
                                            (feedback, i) => (
                                                <li key={i}>{feedback}</li>
                                            ),
                                        )}
                                    </ul>
                                )}
                            </TierAccordion>
                        )}
                    </Accordion.Root>
                    <div className="space-y-3 size-full">
                        {data.tier3 && (
                            <div className="border rounded p-2">
                                <h3 className="font-semibold text-sm">
                                    Tier 3: Qualitative Review
                                </h3>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {isPending && (
                <p className="text-sm text-gray-600">Evaluating...</p>
            )}
            {error && <p className="text-red-600 text-sm">{error.message}</p>}

            {!toggleSection && (
                <Button
                    className="button-primary text-nowrap flex items-center gap-1"
                    onClick={handleJudgeStory}
                    disabled={isPending}
                >
                    <ExamIcon size={20} />
                    {isPending ? 'Evaluating...' : 'Judge Story'}
                </Button>
            )}
            <EvaluationCriteriaDialog />
        </div>
    );
}

function TierAccordion({
    label,
    children,
}: {
    label: string;
    children: ReactNode;
}) {
    return (
        <Accordion.Item
            value={label}
            className="border-gin-500 hover:border-everglade-700 border rounded-2xl transition-all"
        >
            <Accordion.Header>
                <Accordion.Trigger className="group text-left size-full p-3 text-everglade-700 text-sm font-medium tracking-wide uppercase">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1">{label}</div>
                        <CaretDownIcon
                            size={16}
                            className="group-data-panel-open:rotate-0 -rotate-90 transition-all"
                        />
                    </div>
                </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Panel
                className="
                    overflow-hidden transition-all duration-300 ease-out h-[var(--accordion-panel-height)] 
                    data-starting-style:h-0 
                    data-ending-style:h-0
                "
            >
                <div className="p-4 pt-0 normal-case">{children}</div>
            </Accordion.Panel>
        </Accordion.Item>
    );
}
