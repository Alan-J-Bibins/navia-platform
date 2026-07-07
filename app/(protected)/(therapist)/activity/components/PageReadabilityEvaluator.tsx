import Dialog from '@/components/common/Dialog';
import { analyzePageReadability } from '../../utils';
import { StoryPage } from '@/app/(protected)/types';
import { Button } from '@base-ui/react';
import { InfoIcon } from '@phosphor-icons/react';
import Markdown from 'react-markdown';
import ScrollArea from '@/components/common/ScrollArea';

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

## 2. Passive Voice Count
**Linguistic Impact**: Passive voice requires a reader to mentally reverse the sequential order of an event to understand who did what. Experimental studies show that syntactic structures requiring complex grammatical movement—particularly passive sentences—are highly vulnerable to severe processing delays and comprehension errors in autistic children.

**Scientific Evidence**: When reading passive constructions, individuals with autism exhibit significantly reduced accuracy and frequently display error patterns like "thematic role reversals" (misinterpreting the object of the action as the actor). To bypass this specific syntactic hurdle, target text-simplification architectures designed for autistic users systematically catch and convert passive voice directly into active voice.

## 3. Negation Density
**Linguistic Impact**: Negation forces the human brain to construct a mental simulation of a positive state, inhibit it, and then represent its opposite state. This multi-step cognitive processing runs contrary to the highly literal interpretation style characteristic of autism, where readers heavily struggle with abstract, non-literal instruction and language semantics.

**Scientific Evidence**: Research evaluating how children with high-functioning autism navigate grammatical logic indicates that tracking sentences containing explicit negative markers (like not or didn't) presents severe processing challenges. Autistic readers show significant difficulties parsing the correct logical scope of negation within sentences. Minimizing negation density keeps social stories aligned with the literal, straightforward, and positive framing recommended in cognitive behavioral structures.

## 4. Pronoun-Noun Ratio
**Linguistic Impact**: A high ratio of pronouns relative to explicit nouns creates anaphoric ambiguity, forcing the reader to guess who or what an action refers to. While many individuals on the autism spectrum have strong mechanical decoding and word recognition skills, their abstract reading comprehension drops heavily when a text demands complex inferential tracking.

**Scientific Evidence**: Cognitive reading profiles show that autistic individuals encounter distinct reading barriers when it comes to "locating referents" and "locating antecedent events" across text spans. An overabundance of pronouns disrupts anaphora resolution, causing an established processing failure where the reader struggles to mentally bind pronouns back to their target nouns. Keeping this ratio low ensures clarity through literal, explicit naming.
    `

    return (
        <div className="flex flex-col gap-3 bg-merino-100 border border-merino-300 rounded-2xl p-3 w-96 h-fit">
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
                                <Markdown>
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
        <div className="overflow-hidden rounded-lg border border-gin-400">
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
                            <td className="px-2">{value}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
