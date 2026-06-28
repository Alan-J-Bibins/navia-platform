"use client";
import { useRef, useState } from "react";
import { SocialStorySchema } from "./SocialStoryGenerator";
import { BookIcon, PencilIcon, CheckIcon } from "@phosphor-icons/react";
import { ReactFlipBook } from '@vuvandinh203/react-flipbook';
import { Button } from "@base-ui/react";

export default function SocialStoryViewer({ story }: { story: SocialStorySchema }) {
    const [activePage, setActivePage] = useState(0);
    const [editingSentenceId, setEditingSentenceId] = useState<number | null>(null);
    const [editedSentences, setEditedSentences] = useState<Map<number, string>>(new Map());
    const flipBookRef = useRef(null);
    const totalPages = story.pages.length;

    const goToPage = (pageIndex: number) => {
        flipBookRef.current?.flip(pageIndex);
    };

    const incrementActivePage = () => {
        const nextPage = (activePage + 1) % totalPages;
        goToPage(nextPage);
    };

    const decrementActivePage = () => {
        const prevPage = (activePage - 1 + totalPages) % totalPages;
        goToPage(prevPage);
    };

    const handleEditClick = (sentenceId: number) => {
        setEditingSentenceId(sentenceId);
    };

    const handleSentenceSubmit = (sentenceId: number, newText: string) => {
        setEditedSentences(prev => new Map(prev).set(sentenceId, newText));
        setEditingSentenceId(null);
    };

    const handleShowDiff = () => {
        const diff = Array.from(editedSentences.entries()).map(([sentenceId, newText]) => {
            let pageNumber = 0;
            let originalText = '';

            // Find which page contains this sentence
            for (let i = 0; i < story.pages.length; i++) {
                const sentence = story.pages[i].sentences.find(s => s.id === sentenceId);
                if (sentence) {
                    pageNumber = i + 1; // 1-indexed for display
                    originalText = sentence.text;
                    break;
                }
            }

            return {
                sentenceId,
                page: pageNumber,
                original: originalText,
                edited: newText
            };
        });

        console.log('Diff:', diff);
    };

    return (
        <div className="flex h-full w-full gap-3">
            {/* Sidebar Page Selector */}
            <div className="flex flex-col gap-3 p-3 border h-fit border-merino-300 bg-merino-100 rounded-2xl">
                <div className="text-everglade-600 flex items-center gap-1">
                    <BookIcon size={20} />
                    <h4 className="text-sm uppercase font-medium tracking-wide">Pages</h4>
                </div>

                <div className="flex flex-col gap-1">
                    {Array.from({ length: totalPages }, (_, index) => (
                        <button
                            key={index}
                            onClick={() => goToPage(index)}
                            className={`px-3 py-1.5 rounded-2xl border text-sm font-medium transition-colors text-nowrap
                                ${activePage === index ? 'bg-gin-300 text-gin-800 border-gin-500' : 'text-everglade-800 hover:bg-merino-200 border-merino-300 '}`}
                        >
                            Page {index + 1}
                        </button>
                    ))}
                </div>
            </div>

            {/* Flipbook Viewer Container */}
            <div className="flex flex-col justify-start items-center gap-3 w-full group h-fit">
                <div className="flex flex-col items-center justify-start gap-3 w-fit px-12">
                    <h1 className="text-4xl text-center font-medium text-merino-500">{story.title}</h1>

                    <ReactFlipBook
                        ref={flipBookRef}
                        width={600}
                        usePortrait={true}
                        flippingTime={850}
                        drawShadow={true}
                        maxShadowOpacity={0.2}
                        height={450}
                        size="fixed"
                        currentPage={activePage}
                        onPageChange={(page) => setActivePage(page)}
                        useMouseEvents={false}
                        showCover={false}
                        showPageCorners={false}
                    >
                        {story.pages.map((page, index) => (
                            <div key={index} className="border border-merino-300 min-w-96 h-60 rounded-2xl bg-pampas-100 p-6 flex items-center flex-col justify-center">
                                <div className="h-72 border border-merino-300 rounded-2xl" />
                                <div>
                                    {page.sentences.map((sentence) => {
                                        const isEditing = editingSentenceId === sentence.id;
                                        const currentText = editedSentences.get(sentence.id) || sentence.text;

                                        return (
                                            <div key={sentence.id} className="flex items-center gap-2 group/sentence">
                                                {isEditing ? (
                                                    <input
                                                        type="text"
                                                        defaultValue={currentText}
                                                        autoFocus
                                                        className="px-2 py-1 border border-merino-300 rounded text-sm flex-1"
                                                        onKeyDown={(e) => {
                                                            if (e.key === 'Enter') {
                                                                handleSentenceSubmit(sentence.id, e.currentTarget.value);
                                                            } else if (e.key === 'Escape') {
                                                                setEditingSentenceId(null);
                                                            }
                                                        }}
                                                        onBlur={(e) => {
                                                            handleSentenceSubmit(sentence.id, e.currentTarget.value);
                                                        }}
                                                    />
                                                ) : (
                                                    <>
                                                        <p className="flex-1">{currentText}</p>
                                                        <button
                                                            onClick={() => handleEditClick(sentence.id)}
                                                            className="opacity-0 group-hover/sentence:opacity-100 transition-opacity p-1 hover:bg-merino-200 rounded"
                                                        >
                                                            <PencilIcon size={16} />
                                                        </button>
                                                    </>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        ))}
                    </ReactFlipBook>
                </div>

                {/* Navigation Buttons */}
                <div className="flex items-center justify-between w-full px-70">
                    <Button onClick={decrementActivePage} className="button-secondary">
                        Previous
                    </Button>
                    <div className="flex gap-2">
                        <Button onClick={handleShowDiff} className="button-secondary">
                            Show Diff
                        </Button>
                        <Button onClick={incrementActivePage} className="button-secondary">
                            Next
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
