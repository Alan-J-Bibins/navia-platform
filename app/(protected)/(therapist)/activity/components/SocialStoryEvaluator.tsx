import { Button } from "@base-ui/react"
import { EvaluationMetrics } from "../../types"
import { GavelIcon } from "@phosphor-icons/react"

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
                <KeyValueTable data={metricData} />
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

function KeyValueTable({ data }: { data: Array<{ criterion: string, test: string, result: string }> }) {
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
