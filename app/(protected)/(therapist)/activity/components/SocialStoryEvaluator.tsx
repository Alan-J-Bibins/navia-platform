import { Button } from "@base-ui/react"
import { ComprehensiveReport, EvaluationMetrics } from "../../types"
import { GavelIcon, InfoIcon } from "@phosphor-icons/react"
import Dialog from "@/components/common/Dialog"
import ScrollArea from "@/components/common/ScrollArea"
import Markdown from "react-markdown"
import remarkGfm from 'remark-gfm';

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
            <div className="w-full flex justify-between items-center">
                <h4 className="title">Social Story Evaluator</h4>
                <EvaluationCriteriaDialog />
            </div>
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

function EvaluationCriteriaDialog() {
    const text = `
# Carol Gray's 10.4 Social Story Framework: Evaluation & Compliance Specification

---

## 1. Carol Gray 10.4 Criteria

The 10.4 framework outlines ten rigorous criteria that govern the entire lifecycle of a Social Story—from initial research to final real-world sharing. 

1. **One Philosophy, Definition, and Goal (Criterion 1):** Grounded in *Social Humility*. The objective is to share accurate, meaningful social information patiently and supportively rather than demanding or forcing behavioral compliance.
2. **Discovery (Criterion 2):** Pre-writing contextual research to understand the unique perspective, experiences, and specific learning needs of the individual audience member.
3. **Structure (Criterion 3):** The story must feature a clear, descriptive title, a distinct three-part narrative arc (Introduction, Body, and Conclusion), and utilize a streamlined vocabulary consisting of a maximum of two sentence types: Descriptive and Coaching.
4. **Format (Criterion 4):** Tailoring the delivery, formatting, sentence length, and reading complexity to the concrete age, attention span, and traits of the learner.
5. **Tone (Criterion 5):** Ensuring an exclusively objective, safe, and positive voice. Written entirely in the first or third person. It strictly forbids second-person pronouns ("you", "your") and authoritarian demands ("must", "should").
6. **Questions (Criterion 6):** Explicitly answering relevant contextual WH-questions (Who, What, Where, When, Why, How) to unveil the underlying social rationale behind environments.
7. **Celebrate (Criterion 7):** Making celebration a standard habit by ensuring that at least 50% of stories created for an individual praise established talents, skills, and positive baseline attributes rather than addressing challenges.
8. **Formula (Criterion 8):** Adhering to the strict 10.4 mathematical sentence ratio where Descriptive sentences must outnumber Coaching sentences by at least a 4:1 margin, with a strict maximum allowance of exactly one audience-coaching sentence per story.
9. **Revise (Criterion 9):** A quality assurance review phase where the text is systematically checked against all framework parameters before being finalized.
10. **Share (Criterion 10):** A highly planned, positive, human-centered introduction and monitoring phase designed to gauge comprehension and naturally fade the story out over time.

---

## 2. Scope of Automated Evaluation & Execution Methodology

Our automated validation pipeline evaluates the generated text artifact across three distinct execution layers. The table below outlines exactly which criteria are evaluated and how they map to our metrics.

### The Core Metric Matrix

| Metric Name | 10.4 Criterion | Programmatic Evaluation Mechanics |
| :--- | :--- | :--- |
| \`goal_alignment\` | Criterion 1 (Philosophy) | LLM semantic evaluation (0-5 score) checking if the text models objective environmental predictability using Social Humility, heavily penalizing hidden behavioral compliance lists. |
| \`structural_cohesion\` | Criterion 3 (Structure) | LLM macro-evaluation (0-5 score) confirming the complete narrative arc: objective title, descriptive setting setup, chronological body steps, and a reassuring conclusion. |
| \`readability_guardrails\` | Criterion 4 (Format) | Text layer validation checking hard upper limits for max sentence word count, passive voice syntax density, and pronoun tracing clarity. Readability metrics like Flesch-Kincaid Grade and FIRST Readability Index is calculated and analyzed. |
| \`second_person_pronouns\` | Criterion 5 (Tone) | RegEx filter scanning for accusatory \`\byou\b\`, \`\byour\b\`, or \`\byours\b\` tokens. |
| \`absolute_constraints\` | Criterion 5 (Tone) | RegEx filter scanning for authoritarian triggers (\`must\`, \`should\`, \`always\`, \`never\`). |
| \`contextual_rationale\` | Criterion 6 (Questions) | LLM thematic check (0-5 score) ensuring the text explicitly explains the underlying social "Why" behind situational behaviors instead of assuming the reader implicitly knows it. |
| \`celebratory_framing\` | Criterion 7 (Celebrate) | LLM semantic evaluation (0-5 score) verifying that the text actively frames the context around the child's positive traits, strengths, or established baseline skills. |
| \`sentence_ratio_criteria\` | Criterion 8 (Formula) | LLM sentence tokenization and classification. Asserts that the ratio of Descriptive to Coaching sentences is >= 4:1, and total Coaching sentences <= 1. |

---

## 3. Omitted Criteria from the Gray Framework

Because an automated validation system only acts upon the completed text string, it cannot verify the extended human-to-human operations of the 10.4 lifecycle. The following parameters are intentionally avoided by the evaluation pipeline:

*   **Criterion 2 (Discovery):** Omitted because code cannot statically verify whether the initial investigative research into the child's behavioral profile actually took place prior to text generation.
*   **Criterion 7 (Portfolio-Wide Ratio):** While the pipeline checks individual text blocks for positive *Celebratory Framing*, it cannot track the portfolio-wide metric requiring a 50% historical ratio of purely celebratory stories across an entire user account timeline from a single text instance.
*   **Criterion 9 (Revise):** The automated pipeline itself *acts* as the revision tool or gatekeeper. However, the internal human iterative editing loops that happen before software input are outside the scope of text validation.
*   **Criterion 10 (Share):** Omitted entirely because sharing is a physical, real-world intervention process. Programmatic validation cannot measure how an educator or parent introduces the text, checks comprehension, or systematically fades out the story over time.
`
    return (
        <Dialog
            title="Evaluation Criteria"
            trigger={
                <Button className="hover:bg-merino-300 rounded-full p-1 w-fit transition-all text-pampas-600">
                    <InfoIcon size={16} />
                </Button>
            }
        >
            <ScrollArea>
                <div className="markdown max-h-[512]">
                    <Markdown remarkPlugins={[remarkGfm]}>
                        {text}
                    </Markdown>
                </div>
            </ScrollArea>
        </Dialog>
    );
}
