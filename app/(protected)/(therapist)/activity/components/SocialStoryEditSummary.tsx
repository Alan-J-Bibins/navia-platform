"use client";
import { useMemo } from "react";
import { SocialStorySchema } from "./SocialStoryGenerator";
import { PencilIcon, TrashIcon, CheckCircleIcon, ListIcon, XIcon } from "@phosphor-icons/react";
import Dialog from "@/components/common/Dialog";
import { Button } from "@base-ui/react";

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
    onDiscard: () => Promise<void>;
    onContinueEdit: () => void;
    onPublish: (story: SocialStorySchema) => void;
}

export default function SocialStoryEditSummary({
    originalStory,
    currentStory,
    totalChangeCount,
    onDiscard,
    onContinueEdit,
    onPublish,
}: Props) {
    // Compute list of changes
    const changes = useMemo(() => {
        const result: Change[] = [];
        for (let i = 0; i < originalStory.pages.length; i++) {
            const origPage = originalStory.pages[i];
            const currPage = currentStory.pages[i];
            for (let j = 0; j < origPage.sentences.length; j++) {
                const origSentence = origPage.sentences[j];
                const currSentence = currPage.sentences[j];
                if (origSentence.text !== currSentence.text) {
                    result.push({
                        pageIndex: i,
                        sentenceId: origSentence.id,
                        originalText: origSentence.text,
                        editedText: currSentence.text,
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
                <div className="flex items-center gap-2">
                    <PencilIcon size={20} className="text-everglade-600" />
                    <h4 className="text-sm uppercase font-medium tracking-wide text-everglade-600">
                        Edit Summary
                    </h4>
                </div>
                <span className="text-sm text-mineshaft-600">
                    {totalChangeCount} change{totalChangeCount !== 1 ? "s" : ""} made
                </span>
            </div>

            <Dialog
                trigger={
                    <Button>
                        <ListIcon size={16} />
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
                                    <span className="text-xs text-red-600 font-medium mt-0.5">−</span>
                                    <p className="text-sm text-mineshaft-600 line-through opacity-70">
                                        {change.originalText}
                                    </p>
                                </div>
                                <div className="flex items-start gap-2">
                                    <span className="text-xs text-green-600 font-medium mt-0.5">+</span>
                                    <p className="text-sm text-mineshaft-800">
                                        {change.editedText}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </Dialog>

            {/* Action buttons */}
            <div className="flex gap-2 pt-2 border-t border-merino-200">
                <Button type="submit" onClick={onDiscard} className="button-secondary flex items-center gap-2">
                    <TrashIcon size={18} />
                    Discard Story
                </Button>
                <button onClick={onContinueEdit} className="button-secondary flex items-center gap-2">
                    <PencilIcon size={18} />
                    Continue Editing
                </button>
                <button onClick={onPublish} className="button-primary flex items-center gap-2 ml-auto">
                    <CheckCircleIcon size={18} />
                    Publish Story
                </button>
            </div>
        </div>
    );
}
