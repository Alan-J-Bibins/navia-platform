import { Button } from "@base-ui/react"
import { ComprehensiveReport, EvaluationMetrics } from "../../types"
import { GavelIcon } from "@phosphor-icons/react"
import Dialog from "@/components/common/Dialog"
import ScrollArea from "@/components/common/ScrollArea"

export default function SocialStoryEvaluator({
    metrics,
    isLoading,
    isError,
    error,
    onEvaluate,
    onCancel,
}: {
    metrics?: EvaluationMetrics,
    isLoading: boolean,
    isError: boolean,
    error: Error | null,
    onEvaluate: () => void,
    onCancel: () => void,
}) {

    const metricData: Array<{ criterion: string, test: string, result: string }> = [
        { test: "Goal Alignment", criterion: "One Philosophy, Definition, and Goal (Criterion 1)", result: metrics?.goal_alignment ? `${metrics.goal_alignment}/5` : "N/A" },
        { test: "Structural Cohesion", criterion: "Structure (Criterion 3)", result: metrics?.structural_cohesion ? `${metrics.structural_cohesion}/5` : "N/A" },
        { test: "Readability Guardrails", criterion: "Format (Criterion 4)", result: metrics?.passed_all_guardrails ? 'PASS' : 'FAIL' },
        { test: "Absolute Constraints", criterion: "Tone (Criterion 5)", result: metrics?.absolute_constraints ? 'FAIL' : 'PASS' },
        { test: "Second Person Pronouns", criterion: "Tone (Criterion 5)", result: metrics?.second_person_pronouns ? 'FAIL' : 'PASS' },
        { test: "Contextual Rationale", criterion: "Questions (Criterion 6)", result: metrics?.contextual_rationale ? `${metrics.contextual_rationale}/5` : "N/A" },
        { test: "Celebratory Framing", criterion: "Celebrate (Criterion 7)", result: metrics?.celebratory_framing ? `${metrics.celebratory_framing}/5` : "N/A" },
        { test: "Sentence Ratio", criterion: "Formula (Criterion 8)", result: metrics?.sentence_ratio_criteria ? 'PASS' : 'FAIL' },
    ]
    return (
        <div className="box flex flex-col gap-3">
            <h4 className="title">Social Story Evaluator</h4>
            {isLoading && <div><div className="skeleton w-full h-20"></div><Button className="button-destructive w-full mt-2" onClick={onCancel}> Cancel </Button></div>}
            {isError && error && (<div className="p-3 w-full border rounded-2xl text-sm font-medium button-destructive block shadow-none">Error: {error.message}</div>)}
            {metrics && (
                <>
                    <EvaluationReportTable data={metricData} />
                    <ComprehensiveEvaluationReportDialog report={metrics.comprehensive_report} />
                </>
            )}

            {!isLoading && (
                <Button className="button-primary flex justify-center items-center gap-1" onClick={onEvaluate}>
                    <GavelIcon size={20} />
                    Re-evaluate
                </Button>
            )}
        </div>
    )
}

function EvaluationReportTable({ data }: { data: Array<{ criterion: string, test: string, result: string }> }) {
    return (
        <div className="overflow-hidden rounded-lg border border-gin-400">
            <table className="w-full text-sm">
                <thead>
                    <tr className="bg-gin-100 border-b-2 border-b-gin-400">
                        <th className="font-semibold px-2 py-1 text-left">Carol Gray Criterion</th>
                        <th className="font-semibold px-2 py-1 text-left">Factor</th>
                        <th className="font-semibold px-2 py-1 text-left">Result</th>
                    </tr>
                </thead>
                <tbody className="w-full">
                    {data.map((row, id) => (
                        <tr
                            key={row.test}
                            className={`last:border-b-0 border-b border-b-gin-400 w-full ${id % 2 == 0 ? 'bg-gin-300' : 'bg-gin-200'}`}
                        >
                            <td className="font-medium px-2 py-1">
                                {row.criterion}
                            </td>
                            <td className="px-2 py-1">{row.test}</td>
                            <td className="px-2 py-1">{row.result}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

function ComprehensiveEvaluationReportDialog({ report }: { report: ComprehensiveReport }) {
    // Map all factors to Carol Gray's criteria
    const criteriaData = [
        {
            criterion: "Criterion 1: Goal Alignment",
            factors: [
                {
                    name: "Goal Alignment",
                    ...report.tier3_factors.goal_alignment
                }
            ]
        },
        {
            criterion: "Criterion 3: Structural Cohesion",
            factors: [
                {
                    name: "Structural Cohesion",
                    ...report.tier3_factors.structural_cohesion
                }
            ]
        },
        {
            criterion: "Criterion 4: Format & Readability",
            factors: [
                {
                    name: "Flesch-Kincaid Grade",
                    ...report.tier2_factors.flesch_kincaid_grade
                },
                {
                    name: "FIRST Readability Index",
                    ...report.tier2_factors.first_readability_index
                },
                {
                    name: "Max Sentence Length",
                    ...report.tier2_factors.max_sentence_length
                }
            ]
        },
        {
            criterion: "Criterion 5: Tone & Voice",
            factors: [
                {
                    name: "Second Person Pronouns",
                    ...report.tier1_factors.second_person_pronouns
                },
                {
                    name: "Absolute Constraints",
                    ...report.tier1_factors.absolute_constraints
                },
                {
                    name: "Negation Density",
                    ...report.tier2_factors.negation_density
                },
                {
                    name: "Passive Voice Count",
                    ...report.tier2_factors.passive_voice_count
                }
            ]
        },
        {
            criterion: "Criterion 6: Contextual Rationale",
            factors: [
                {
                    name: "WH-Questions & Why",
                    ...report.tier3_factors.contextual_rationale
                }
            ]
        },
        {
            criterion: "Criterion 7: Celebratory Framing",
            factors: [
                {
                    name: "Strengths-Based Approach",
                    ...report.tier3_factors.celebratory_framing
                }
            ]
        },
        {
            criterion: "Criterion 8: Sentence Formula",
            factors: [
                {
                    name: "Sentence Ratio",
                    ...report.tier1_factors.sentence_ratio_criteria
                },
                {
                    name: "Sentence Type Classification",
                    ...report.tier1_factors.sentence_type_criteria
                }
            ]
        },
        {
            criterion: "Criterion 9: Literal Precision",
            factors: [
                {
                    name: "Pronoun-to-Noun Ratio",
                    ...report.tier2_factors.pronoun_noun_ratio
                }
            ]
        }
    ]

    return (
        <Dialog
            title="Comprehensive Evaluation Report"
            trigger={
                <Button className="button-secondary w-full">
                    View Detailed Report
                </Button>
            }
        >
            <ScrollArea>
                <div className="flex flex-col gap-3 max-h-[600]">
                    {criteriaData.map((section) => (
                        <div key={section.criterion} className="flex flex-col gap-2">
                            <h5 className="text-sm font-semibold text-mineshaft-700 border-b border-merino-300 pb-1">
                                {section.criterion}
                            </h5>
                            <div className="overflow-hidden rounded-lg border border-merino-300">
                                <table className="w-full text-sm">
                                    <thead>
                                        <tr className="bg-merino-100 border-b-2 border-merino-300">
                                            <th className="font-semibold px-3 py-2 text-left">Factor</th>
                                            <th className="font-semibold px-3 py-2 text-left w-20">Status</th>
                                            <th className="font-semibold px-3 py-2 text-left w-24">Score</th>
                                            <th className="font-semibold px-3 py-2 text-left w-32">Threshold</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {section.factors.map((factor, idx) => (
                                            <tr
                                                key={factor.name}
                                                className={`border-b border-merino-200 last:border-b-0 ${idx % 2 === 0 ? 'bg-white' : 'bg-merino-50'}`}
                                            >
                                                <td className="px-3 py-2">
                                                    <div className="flex flex-col">
                                                        <span className="font-medium text-mineshaft-800">
                                                            {factor.name}
                                                        </span>
                                                        <span className="text-xs text-mineshaft-500 mt-0.5">
                                                            {factor.explanation}
                                                        </span>
                                                    </div>
                                                </td>
                                                <td className="px-3 py-2">
                                                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${factor.passed
                                                            ? 'bg-green-100 text-green-800'
                                                            : 'bg-red-100 text-red-800'
                                                        }`}>
                                                        {factor.passed ? 'PASS' : 'FAIL'}
                                                    </span>
                                                </td>
                                                <td className="px-3 py-2 text-mineshaft-700">
                                                    {String(factor.score)}
                                                </td>
                                                <td className="px-3 py-2 text-mineshaft-600 text-xs">
                                                    {factor.threshold || '—'}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    ))}

                    {/* Annotated Sentences Section */}
                    <div className="flex flex-col gap-2">
                        <h5 className="text-sm font-semibold text-mineshaft-700 border-b border-merino-300 pb-1">
                            Sentence Classification
                        </h5>
                        <div className="overflow-hidden rounded-lg border border-merino-300">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="bg-merino-100 border-b-2 border-merino-300">
                                        <th className="font-semibold px-3 py-2 text-left w-12">#</th>
                                        <th className="font-semibold px-3 py-2 text-left">Sentence</th>
                                        <th className="font-semibold px-3 py-2 text-left w-32">Type</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {report.annotated_sentences.map((sentence, idx) => (
                                        <tr
                                            key={sentence.id}
                                            className={`border-b border-merino-200 last:border-b-0 ${idx % 2 === 0 ? 'bg-white' : 'bg-merino-50'}`}
                                        >
                                            <td className="px-3 py-2 text-mineshaft-500 font-mono text-xs">
                                                {sentence.id}
                                            </td>
                                            <td className="px-3 py-2 text-mineshaft-800">
                                                {sentence.text}
                                            </td>
                                            <td className="px-3 py-2">
                                                <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${sentence.type === 'Descriptive' ? 'bg-blue-100 text-blue-800' :
                                                        sentence.type === 'Coaching' ? 'bg-amber-100 text-amber-800' :
                                                            'bg-red-100 text-red-800'
                                                    }`}>
                                                    {sentence.type}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </ScrollArea>
        </Dialog>
    )
}
