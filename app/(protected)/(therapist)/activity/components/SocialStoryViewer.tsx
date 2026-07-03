'use client';
import { useRef, useState, useMemo, useEffect } from 'react';
import { SocialStorySchema } from './SocialStoryGenerator';
import {
    BookIcon,
    PencilIcon,
    ArrowUUpLeftIcon,
    ArrowUUpRightIcon,
    TrashIcon,
    ChecksIcon,
    ArrowLeftIcon,
    ArrowRightIcon,
} from '@phosphor-icons/react';
import { ReactFlipBook } from '@vuvandinh203/react-flipbook';
import { Button } from '@base-ui/react';

interface Props {
    story: SocialStorySchema;
    originalStory: SocialStorySchema;
    activePage: number;
    setActivePage: (page: number) => void;
    onEdit: (pageIndex: number, sentenceId: number, newText: string) => void;
    onUndo: (pageIndex: number) => void;
    onRedo: (pageIndex: number) => void;
    onClearAll: () => void;
    canUndo: boolean;
    canRedo: boolean;
    hasHistory: boolean;
    totalChangeCount: number;
    pageChangeCounts: number[];
    isConfirmed: boolean;
    setIsConfirmed: (value: boolean) => void;
}

// Helper: check if a page has any changes
function hasPageChanges(
    currentPage: { sentences: { text: string }[] },
    originalPage: { sentences: { text: string }[] },
): boolean {
    if (currentPage.sentences.length !== originalPage.sentences.length)
        return true;
    return currentPage.sentences.some(
        (s, i) => s.text !== originalPage.sentences[i].text,
    );
}

export default function SocialStoryViewer({
    story,
    originalStory,
    activePage,
    setActivePage,
    onEdit,
    onUndo,
    onRedo,
    onClearAll,
    canUndo,
    canRedo,
    hasHistory,
    totalChangeCount,
    pageChangeCounts,
    isConfirmed,
    setIsConfirmed,
}: Props) {
    const [editingSentenceId, setEditingSentenceId] = useState<number | null>(
        null,
    );
    const flipBookRef = useRef(null);
    const totalPages = story.pages.length;

    // Derive per-page change status (no extra state)
    const pageChanges = useMemo(() => {
        return story.pages.map((page, i) =>
            hasPageChanges(page, originalStory.pages[i]),
        );
    }, [story, originalStory]);

    const goToPage = (pageIndex: number) => {
        flipBookRef.current?.flip(pageIndex);
    };

    const incrementActivePage = () => {
        goToPage((activePage + 1) % totalPages);
    };

    const decrementActivePage = () => {
        goToPage((activePage - 1 + totalPages) % totalPages);
    };

    const handleSentenceSubmit = (
        pageIndex: number,
        sentenceId: number,
        newText: string,
    ) => {
        const page = story.pages[pageIndex];
        const originalSentence = page.sentences.find(
            (s) => s.id === sentenceId,
        );
        if (originalSentence && newText !== originalSentence.text) {
            onEdit(pageIndex, sentenceId, newText);
        }
        setEditingSentenceId(null);
    };

    if (!isConfirmed)
        return (
            <>
                {/* ── Page nav with asterisks ── */}
                <div className="flex flex-col gap-3 p-3 border h-fit border-merino-300 bg-merino-100 rounded-2xl w-fit">
                    <div className="text-everglade-600 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1">
                            <BookIcon size={20} />
                            <h4 className="text-sm uppercase font-medium tracking-wide">
                                Pages
                            </h4>
                        </div>
                        {totalChangeCount > 0 && (
                            <div className="flex items-center gap-2">
                                <span className="w-5 h-5 rounded-full bg-gin-300 flex items-center justify-center text-xs font-medium text-gin-800">
                                    {totalChangeCount}
                                </span>
                                <button
                                    onClick={onClearAll}
                                    className="p-1 hover:bg-merino-200 rounded-full transition-all"
                                    title="Clear all changes"
                                >
                                    <TrashIcon
                                        size={16}
                                        className="text-gin-600"
                                    />
                                </button>
                            </div>
                        )}
                    </div>
                    <div className="flex flex-col gap-1">
                        {Array.from({ length: totalPages }, (_, index) => (
                            <button
                                key={index}
                                onClick={() => goToPage(index)}
                                className={`px-3 py-1.5 rounded-2xl border text-sm font-medium transition-colors text-nowrap flex items-center justify-between gap-2
                                ${activePage === index ? 'bg-gin-300 text-gin-800 border-gin-500' : 'text-everglade-800 hover:bg-merino-200 border-merino-300'}`}
                            >
                                <span>
                                    Page {index + 1}
                                    {pageChanges[index] && (
                                        <span className="ml-1 text-gin-600 font-bold">
                                            *
                                        </span>
                                    )}
                                </span>
                                {pageChangeCounts[index] > 0 && (
                                    <span className="w-5 h-5 rounded-full bg-gin-300 flex items-center justify-center text-xs font-medium text-gin-800">
                                        {pageChangeCounts[index]}
                                    </span>
                                )}
                            </button>
                        ))}
                    </div>
                </div>

                {/* ── Flip book ── */}
                <div className="flex flex-col justify-start items-center gap-3 w-full group h-fit col-span-2">
                    <div className="flex flex-col items-center justify-start gap-3 w-fit px-12">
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
                            {story.pages.map((page, pageIndex) => (
                                <div
                                    key={pageIndex}
                                    className="border border-merino-300 min-w-96 h-60 rounded-2xl bg-pampas-100 p-6 flex items-center flex-col justify-center"
                                >
                                    <div className="h-72 border border-merino-300 rounded-2xl" />
                                    <div>
                                        {page.sentences.map((sentence) => {
                                            const isEditing =
                                                editingSentenceId ===
                                                sentence.id;

                                            return (
                                                <div
                                                    key={sentence.id}
                                                    className="flex items-center gap-2 group/sentence"
                                                >
                                                    {isEditing ? (
                                                        <input
                                                            type="text"
                                                            defaultValue={
                                                                sentence.text
                                                            }
                                                            autoFocus
                                                            className="px-2 py-1 border border-merino-300 rounded text-sm flex-1"
                                                            onKeyDown={(e) => {
                                                                if (
                                                                    e.key ===
                                                                    'Enter'
                                                                ) {
                                                                    handleSentenceSubmit(
                                                                        pageIndex,
                                                                        sentence.id,
                                                                        e
                                                                            .currentTarget
                                                                            .value,
                                                                    );
                                                                } else if (
                                                                    e.key ===
                                                                    'Escape'
                                                                ) {
                                                                    setEditingSentenceId(
                                                                        null,
                                                                    );
                                                                }
                                                            }}
                                                            onBlur={(e) => {
                                                                handleSentenceSubmit(
                                                                    pageIndex,
                                                                    sentence.id,
                                                                    e
                                                                        .currentTarget
                                                                        .value,
                                                                );
                                                            }}
                                                        />
                                                    ) : (
                                                        <>
                                                            <p className="flex-1">
                                                                {sentence.text}
                                                            </p>
                                                            <button
                                                                onClick={() =>
                                                                    setEditingSentenceId(
                                                                        sentence.id,
                                                                    )
                                                                }
                                                                className="opacity-0 group-hover/sentence:opacity-100 transition-all p-1 hover:bg-merino-200 rounded-full"
                                                            >
                                                                <PencilIcon
                                                                    size={16}
                                                                />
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

                        {/* ── Controls with per-page undo/redo ── */}
                        <div className="flex items-center justify-between w-full">
                            <Button
                                onClick={decrementActivePage}
                                disabled={activePage === 0}
                                className="button-secondary"
                                title="Previous"
                                suppressHydrationWarning
                            >
                                <ArrowLeftIcon size={20} />
                            </Button>
                            <div className="flex gap-2 items-center">
                                {hasHistory && (
                                    <>
                                        <Button
                                            onClick={() => onUndo(activePage)}
                                            disabled={!canUndo}
                                            className="button-secondary"
                                            title="Undo"
                                        >
                                            <ArrowUUpLeftIcon size={18} />
                                        </Button>
                                        <Button
                                            onClick={() => onRedo(activePage)}
                                            disabled={!canRedo}
                                            className="button-secondary"
                                            title="Redo"
                                        >
                                            <ArrowUUpRightIcon size={18} />
                                        </Button>
                                    </>
                                )}
                            </div>
                            {activePage < story.pages.length - 1 ? (
                                <Button
                                    onClick={incrementActivePage}
                                    className="button-secondary"
                                    title="Next"
                                >
                                    <ArrowRightIcon size={20} />
                                </Button>
                            ) : (
                                <Button
                                    onClick={() => setIsConfirmed(true)}
                                    className="button-primary flex items-center delay-75 hover:gap-1 gap-0 group/button"
                                >
                                    <ChecksIcon size={20} />
                                    <span
                                        className="max-w-0 overflow-hidden whitespace-nowrap transition-all duration-300 ease-in-out
                                    group-hover/button:max-w-40 text-sm"
                                    >
                                        Confirm
                                    </span>
                                </Button>
                            )}
                        </div>
                    </div>
                </div>
            </>
        );
    else
        return (
            <div className="p-3 rounded-2xl border border-merino-300 bg-merino-100 w-full h-full col-span-2">
                <h1 className="title">Social Story Overview</h1>

                <div className="grid grid-cols-4 w-full h-full">
                    {story.pages.map((page) => {
                        return (
                            <div key={page.page_number} className="p-3 text-sm">
                                <div className="border border-merino-300 rounded-2xl w-full h-30" />
                                {page.sentences.map((sentence) => {
                                    return (
                                        <p key={sentence.id}>{sentence.text}</p>
                                    );
                                })}
                            </div>
                        );
                    })}
                </div>
            </div>
        );
}
