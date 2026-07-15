'use client';
import { useMemo } from 'react';
import { SocialStorySchema } from '@/app/(protected)/types';
import { ListIcon } from '@phosphor-icons/react';
import Dialog from '@/components/common/Dialog';
import { Button } from '@base-ui/react';

interface Change {
    pageIndex: number;
    sentenceId: number;
    originalText: string;
    editedText: string;
}

interface Props {
    originalStory: SocialStorySchema;
    currentStory: SocialStorySchema;
    totalChangeCount: number;
}

export default function SocialStoryEditSummary({
    originalStory,
    currentStory,
    totalChangeCount,
}: Props) {
    // Compute list of changes
    const changes = useMemo(() => {
        const result: Change[] = [];
        for (let i = 0; i < originalStory.pages.length; i++) {
            const origPage = originalStory.pages[i];
            const currPage = currentStory.pages[i];
            if (!currPage) continue;

            const maxLen = Math.max(origPage.sentences.length, currPage.sentences.length);
            for (let j = 0; j < maxLen; j++) {
                const origSentence = origPage.sentences[j];
                const currSentence = currPage.sentences[j];
                const origText = origSentence?.text ?? '';
                const currText = currSentence?.text ?? '';

                if (origText !== currText) {
                    result.push({
                        pageIndex: i,
                        sentenceId: origSentence?.id ?? currSentence?.id ?? j,
                        originalText: origText,
                        editedText: currText,
                    });
                }
            }
        }
        return result;
    }, [originalStory, currentStory]);

    return (
        <div className="flex flex-col gap-3 p-4 border border-merino-300 bg-merino-100 rounded-2xl">
            {/* Header with total changes */}
            <div className="flex items-center justify-between">
                <h4 className="title">Edit Summary</h4>
                <span className="text-sm text-mineshaft-600">
                    {totalChangeCount} change{totalChangeCount !== 1 ? 's' : ''}{' '}
                    made
                </span>
            </div>

            <Dialog
                disabled={totalChangeCount === 0}
                trigger={
                    <Button className="button-primary flex items-center gap-1 justify-center">
                        <ListIcon size={20} />
                        View all changes
                    </Button>
                }
                title="Edit List"
                description="Review all edits made to the story."
            >
                <div className="flex flex-col gap-2 overflow-y-auto max-h-96">
                    {changes.map((change) => (
                        <div
                            key={`${change.pageIndex}-${change.sentenceId}`}
                            className="flex flex-col gap-1 p-3 border border-merino-200 rounded-xl bg-pampas-100"
                        >
                            <div className="flex items-center gap-2 text-xs text-mineshaft-500">
                                <span>Page {change.pageIndex + 1}</span>
                                <span>•</span>
                                <span>Sentence {change.sentenceId}</span>
                            </div>
                            <div className="flex flex-col gap-1">
                                <div className="flex items-start gap-2">
                                    <span className="text-xs text-red-600 font-medium mt-0.5">
                                        −
                                    </span>
                                    <p className="text-sm text-mineshaft-600 line-through opacity-70">
                                        {change.originalText}
                                    </p>
                                </div>
                                <div className="flex items-start gap-2">
                                    <span className="text-xs text-green-600 font-medium mt-0.5">
                                        +
                                    </span>
                                    <p className="text-sm text-mineshaft-800">
                                        {change.editedText}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </Dialog>
        </div>
    );
}
