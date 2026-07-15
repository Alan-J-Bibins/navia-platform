import Dialog from '@/components/common/Dialog';
import { analyzePageReadability } from '../../utils';
import { StoryPage } from '@/app/(protected)/types';
import { Button } from '@base-ui/react';
import { InfoIcon } from '@phosphor-icons/react';
import Markdown from 'react-markdown';
import ScrollArea from '@/components/common/ScrollArea';
import remarkGfm from 'remark-gfm';

export default function PageReadabilityEvaluator({
    page,
}: {
    page: StoryPage;
}) {
    const page_text = page.sentences.map((sentence) => sentence.text).join(' ');
    const readabilityResults = analyzePageReadability(page_text);

    const resultsDisplayRecord: Record<string, string> = {
        'Total Sentences': readabilityResults.totalSentences.toString(),
        'Total Words': readabilityResults.totalWords.toString(),
        'Max Sentence Length': readabilityResults.maxSentenceLength.toString(),
        'Passive Voice Count': readabilityResults.passiveVoiceCount.toString(),
        'Negation Density': readabilityResults.negationDensity.toString(),
        'Pronoun-Noun Ratio': readabilityResults.pronounNounRatio.toString(),
    };

    const text = ` # Why does Readability matter?

## 1. Max Sentence Length
**Linguistic Impact**: Sentence length is one of the most critical predictors of text accessibility for individuals with autism. Research analyzing text comprehension features demonstrates that long and structurally complex sentences impose a massive cognitive load on autistic readers, heavily stressing a shorter working memory span.

**Scientific Evidence**: Because extended syntactic patterns directly undermine comprehension, automated language technologies engineered explicitly for the autism spectrum utilize programmatic rules to truncate long compound sentences down into smaller, isolated semantic chunks to guarantee readability.

**Target Calibration**: This metric must be kept as **low** as possible. Restricting sentence boundaries ensures that each prose line introduces only one clear, isolated semantic idea, preventing working memory exhaustion.

## 2. Passive Voice Count
**Linguistic Impact**: Passive voice requires a reader to mentally reverse the sequential order of an event to understand who did what. Experimental studies show that syntactic structures requiring complex grammatical movement—particularly passive sentences—are highly vulnerable to severe processing delays and comprehension errors in autistic children.

**Scientific Evidence**: When reading passive constructions, individuals with autism exhibit significantly reduced accuracy and frequently display error patterns like "thematic role reversals" (misinterpreting the object of the action as the actor). To bypass this specific syntactic hurdle, target text-simplification architectures designed for autistic users systematically catch and convert passive voice directly into active voice.

**Target Calibration**: This metric should be strictly **minimized**, pushing for a baseline close to **zero**. Standardizing on direct active-voice arrangements ensures a predictable chronological flow where actors always precede their actions.

## 3. Negation Density
**Linguistic Impact**: Negation forces the human brain to construct a mental simulation of a positive state, inhibit it, and then represent its opposite state. This multi-step cognitive processing runs contrary to the highly literal interpretation style characteristic of autism, where readers heavily struggle with abstract, non-literal instruction and language semantics.

**Scientific Evidence**: Research evaluating how children with high-functioning autism navigate grammatical logic indicates that tracking sentences containing explicit negative markers (like not or didn't) presents severe processing challenges. Autistic readers show significant difficulties parsing the correct logical scope of negation within sentences. Minimizing negation density keeps social stories aligned with the literal, straightforward, and positive framing recommended in cognitive behavioral structures.

**Target Calibration**: This baseline should be kept exceptionally **low**. The structural grammar should be biased heavily toward affirmative, proactive phrasing that details exactly what *to* do, rather than what *not* to do.

## 4. Pronoun-Noun Ratio
**Linguistic Impact**: A high ratio of pronouns relative to explicit nouns creates anaphoric ambiguity, forcing the reader to guess who or what an action refers to. While many individuals on the autism spectrum have strong mechanical decoding and word recognition skills, their abstract reading comprehension drops heavily when a text demands complex inferential tracking.

**Scientific Evidence**: Cognitive reading profiles show that autistic individuals encounter distinct reading barriers when it comes to "locating referents" and "locating antecedent events" across text spans. An overabundance of pronouns disrupts anaphora resolution, causing an established processing failure where the reader struggles to mentally bind pronouns back to their target nouns. Keeping this ratio low ensures clarity through literal, explicit naming.

**Target Calibration**: This ratio should be kept distinctly **low**. Favoring explicit, repeated nouns over pronouns removes tracking ambiguity, allowing the reader to immediately recognize characters and objects without relying on context clues.


## Dynamic Age-Calibrated Thresholds

Readability limits are not static. To reduce cognitive load effectively, the evaluation pipeline dynamically adjusts its strictness based on the target reader's age window. As an individual's cognitive working memory expands, the framework shifts its numerical parameters across **four distinct lifespan tiers**.

### 1. The Lifespan Threshold Matrix

| Metric Key | Early Childhood (<=5) | Primary School (6 - 9) | Middle School (10 - 14) | Young Adult (15+) |
| :--- | :--- | :--- | :--- | :--- |
| **Max Sentence Length** | <= 6 words | <= 12 words | <= 15 words | <= 18 words |
| **Max Passive Structures** | Strict 0 | Strict 0 | <= 1 structure | <= 2 structures |
| **Max Pronoun-to-Noun Ratio** | <= 0.20 | <= 0.35 | <= 0.50 | <= 0.60 |
| **Max Negation Density** | <= 1.0 | <= 1.5 | <= 2.0 | <= 2.5 |
| **Max Flesch-Kincaid Grade** | 0.5 | Sliding Scale *(see below)* | Sliding Scale *(see below)* | 10.0 |
| **Min FIRST Readability Index** | 95.0 | Sliding Scale *(see below)* | 80.0 | 70.0 |

---

### 2. Operational Breakdown of the Growth Scales

To prevent sharp, artificial grading cliffs as a child transitions between developmental stages, the framework leverages custom linear scaling equations for school-age intervals.

#### The Primary School Window (Ages 6 to 9)
During this critical stage of literacy development, tolerances scale incrementally matching the child's exact age in years:
*   **Flesch-Kincaid Target Grade:** Automatically scales with the equation \`Age - 5.0\`. A 7-year-old is limited strictly to a \`2.0\` grade level.
*   **FIRST Readability Index Floor:** Uses a dynamic deceleration scale to calculate sentence complexity tolerance: \`95.0 - 2.5 * (Age - 7)\`.

#### The Middle School Window (Ages 10 to 14)
As inferential processing abilities begin to mature, the metrics shift to support lengthier structural progressions:
*   **Flesch-Kincaid Target Grade:** Calculated using the equation \`Age - 4.0\`. 
*   **Passive Structures:** Relaxes from a strict zero-tolerance baseline to allow a maximum of **1** passive structure per text instance to introduce nuanced object tracking safely.


**Note**
Since Flesch-Kincaid Grade and FIRST Readability Index relies on Type-Token Ratios, we have omitted their calculation for per-page readability analysis. They will be calculatd during the final evaluation.
`

    return (
        <div className="flex flex-col gap-3 bg-merino-100 border border-merino-300 rounded-2xl p-3 lg:min-w-lg h-fit">
            <div className="flex justify-between items-center">
                <h1 className="title">
                    Readability Analysis of Page {page.page_number}
                </h1>

                <Dialog
                    title='Readability Metrics Information'
                    trigger={
                        <Button className="hover:bg-merino-300 rounded-full p-1 w-fit transition-all text-pampas-600">
                            <InfoIcon size={16} />
                        </Button>
                    }
                >
                    <div className='h-[512]'>
                        <ScrollArea>
                            <div className='markdown'>
                                <Markdown remarkPlugins={[remarkGfm]}>
                                    {text}
                                </Markdown>
                            </div>
                        </ScrollArea>
                    </div>
                </Dialog>
            </div>

            <KeyValueTable data={resultsDisplayRecord} />
        </div>
    );
}

function KeyValueTable({ data }: { data: Record<string, string> }) {
    return (
        <div className="overflow-hidden rounded-lg border border-gin-400 text-lg">
            <table className="w-full">
                <tbody className="w-full">
                    {Object.entries(data).map(([key, value], id) => (
                        <tr
                            key={key}
                            className={`last:border-b-0 border-b border-b-gin-400 w-full ${id % 2 == 0 ? 'bg-gin-300' : 'bg-gin-200'}`}
                        >
                            <td className="font-medium px-2 border-gin-400">
                                {key}
                            </td>
                            <td className="p-2">{value}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
