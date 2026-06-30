import { analyzePageReadability } from "../../utils";
import { StoryPage } from "./SocialStoryGenerator";

export default function PageReadabilityEvaluator({ page }: { page: StoryPage }) {
    const page_text = page.sentences.map((sentence) => sentence.text).join(" ");
    const readabilityResults = analyzePageReadability(page_text);
    return (
        <div className="flex flex-col gap-3 bg-merino-100 border border-merino-300 rounded-2xl p-3 w-full">
            <h1 className="title">Readability Analysis of Page {page.page_number}</h1>

            <pre>{JSON.stringify(readabilityResults, null, 4)}</pre>

            <p className="text-wrap w-full">Analyzed text: {page_text}</p>
        </div>
    )
}
