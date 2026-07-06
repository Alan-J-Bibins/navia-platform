import { analyzePageReadability } from '../../utils';
import { StoryPage } from '@/app/(protected)/types';

export default function PageReadabilityEvaluator({
    page,
}: {
    page: StoryPage;
}) {
    const page_text = page.sentences.map((sentence) => sentence.text).join(' ');
    const readabilityResults = analyzePageReadability(page_text);
    console.log(Object.entries(readabilityResults));

    const resultsDisplayRecord: Record<string, string> = {
        'Total Sentences': readabilityResults.totalSentences.toString(),
        'Total Words': readabilityResults.totalWords.toString(),
        'Max Sentence Length': readabilityResults.maxSentenceLength.toString(),
        'Passive Voice Count': readabilityResults.passiveVoiceCount.toString(),
        'Negation Density': readabilityResults.negationDensity.toString(),
        'Pronoun-Noun Ratio': readabilityResults.pronounNounRatio.toString(),
    };

    return (
        <div className="flex flex-col gap-3 bg-merino-100 border border-merino-300 rounded-2xl p-3 w-full h-fit">
            <h1 className="title">
                Readability Analysis of Page {page.page_number}
            </h1>

            <KeyValueTable data={resultsDisplayRecord} />
        </div>
    );
}

function KeyValueTable({ data }: { data: Record<string, string> }) {
    return (
        <div className="overflow-hidden rounded-lg border border-gin-400">
            <table className="w-full text-sm">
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
