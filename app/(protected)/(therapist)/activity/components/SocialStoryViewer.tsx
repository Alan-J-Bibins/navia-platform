'use client';
import { useRef, useState, useMemo } from 'react';
import {
    BookIcon, PencilIcon, ArrowUUpLeftIcon, ArrowUUpRightIcon,
    TrashIcon, ChecksIcon, ArrowLeftIcon, ArrowRightIcon,
    ImageBrokenIcon,
} from '@phosphor-icons/react';
import { ReactFlipBook } from '@vuvandinh203/react-flipbook';
import { Avatar, Button } from '@base-ui/react';
import StoryPageImage from './StoryPageImage';
import { useSocialStoryStore } from '../../stores/useSocialStoryStore';
import { SocialStorySchema } from '@/app/(protected)/types';
import { useSearchParams } from 'next/navigation';
import ScrollArea from '@/components/common/ScrollArea';

// Helper
function hasPageChanges(
    current: { sentences: { text: string }[] },
    original?: { sentences: { text: string }[] },
): boolean {
    if (!original) return true;
    if (current.sentences.length !== original.sentences.length) return true;
    return current.sentences.some((s, i) => s.text !== original.sentences[i]?.text);
}

export default function SocialStoryViewer({ autoSaveAction }: { autoSaveAction: (story: SocialStorySchema) => Promise<void> }) {
    const [editingPage, setEditingPage] = useState<number | null>(null);
    const [editText, setEditText] = useState('');
    const flipBookRef = useRef(null);

    // ── Select raw state (stable references) ───────────────────────
    const originalStory = useSocialStoryStore(s => s.originalStory);
    const history = useSocialStoryStore(s => s.history);
    const activePage = useSocialStoryStore(s => s.activePage);
    const phase = useSocialStoryStore(s => s.phase);

    // ── Select actions (stable function references) ────────────────
    const setActivePage = useSocialStoryStore(s => s.setActivePage);
    const editPage = useSocialStoryStore(s => s.editPage);
    const undo = useSocialStoryStore(s => s.undo);
    const redo = useSocialStoryStore(s => s.redo);
    const clearAll = useSocialStoryStore(s => s.clearAll);
    const setPhase = useSocialStoryStore(s => s.setPhase);

    // ── Compute derived values with useMemo ────────────────────────
    const story = useMemo<SocialStorySchema>(() => ({
        ...originalStory,
        pages: history.map(ph => ph.states[ph.index]),
    }), [originalStory, history]);

    const originalPages = useMemo(
        () => history.map(ph => ph.states[0]),
        [history],
    );

    const pageChangeCounts = useMemo(
        () => history.map(ph => ph.index),
        [history],
    );

    const totalChangeCount = useMemo(
        () => history.reduce((sum, ph) => sum + ph.index, 0),
        [history],
    );

    const canUndo = history[activePage]?.index > 0;
    const canRedo = history[activePage]
        ? history[activePage].index < history[activePage].states.length - 1
        : false;

    const isConfirmed = phase === 'confirmed';
    const totalPages = story.pages.length;
    const hasHistory = canUndo || canRedo;

    const pageChanges = useMemo(
        () => story.pages.map((page, i) => hasPageChanges(page, originalPages[i])),
        [story, originalPages],
    );

    // ── Local edit handlers (these stay local — they're UI-only) ───
    const handleStartEdit = (pageIndex: number) => {
        const fullText = story.pages[pageIndex].sentences.map(s => s.text).join('\n');
        setEditText(fullText);
        setEditingPage(pageIndex);
    };

    const handleSaveEdit = (text?: string) => {
        if (editingPage !== null) {
            editPage(editingPage, text ?? editText);
            setEditingPage(null);
            setEditText('');
        }
    };

    const handleCancelEdit = () => {
        setEditingPage(null);
        setEditText('');
    };

    const goToPage = (pageIndex: number) => flipBookRef.current?.flip(pageIndex);

    const searchParams = useSearchParams();
    const shouldGenerateImages = searchParams.get('generateImages') === 'true';
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';


    // ── Confirmed overview (read-only grid) ────────────────────────
    if (isConfirmed) {
        return (
            <div className="p-3 rounded-2xl border border-merino-300 bg-merino-100 w-full h-full col-span-2">
                <h1 className="title">Social Story Overview</h1>
                <div className="grid grid-cols-4 w-full h-full">
                    {story.pages.map((page) => (
                        <div key={page.page_number} className="p-3 text-sm">
                            <Avatar.Root>
                                <Avatar.Image
                                    src={`${apiUrl}${page.image_path}`}
                                    className='object-contain w-full rounded-2xl'
                                />
                                <Avatar.Fallback >
                                    <div className='size-40 rounded-2xl bg-merino-200 border border-merino-300 flex items-center justify-center'>
                                        <ImageBrokenIcon size={48} className="text-merino-400" />
                                    </div>
                                </Avatar.Fallback>
                            </Avatar.Root>
                            {page.sentences.map((sentence) => (
                                <p key={sentence.id}>{sentence.text}</p>
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    // ── Editing view ───────────────────────────────────────────────
    return (
        <>
            {/* Page nav */}
            <div className="flex flex-col gap-3 p-3 border h-fit border-merino-300 bg-merino-100 rounded-2xl w-fit">
                <div className="text-everglade-600 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1">
                        <BookIcon size={20} />
                        <h4 className="text-sm uppercase font-medium tracking-wide">Pages</h4>
                    </div>
                    {totalChangeCount > 0 && (
                        <div className="flex items-center gap-2">
                            <span className="w-5 h-5 rounded-full bg-gin-300 flex items-center justify-center text-xs font-medium text-gin-800">
                                {totalChangeCount}
                            </span>
                            <button onClick={clearAll} className="p-1 hover:bg-merino-200 rounded-full transition-all" title="Clear all changes">
                                <TrashIcon size={16} className="text-gin-600" />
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
                                {pageChanges[index] && <span className="ml-1 text-gin-600 font-bold">*</span>}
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

            {/* Flip book */}
            <div className="flex flex-col justify-start items-center gap-3 w-full group h-fit col-span-2">
                <div className="flex flex-col items-center justify-start gap-3 w-fit px-12">
                    <ReactFlipBook
                        ref={flipBookRef}
                        width={650}
                        usePortrait={true}
                        flippingTime={850}
                        drawShadow={true}
                        maxShadowOpacity={0.4}
                        height={550}
                        size="fixed"
                        currentPage={activePage}
                        onPageChange={(page) => setActivePage(page)}
                        useMouseEvents={false}
                        showCover={false}
                        showPageCorners={false}
                    >
                        {story.pages.map((page, pageIndex) => {
                            const isEditing = editingPage === pageIndex;
                            return (
                                <div key={pageIndex} className="border border-merino-300 min-w-96 h-60 rounded-2xl bg-pampas-100 p-6 flex
                                items-center flex-col justify-center">
                                    <StoryPageImage
                                        autoSaveAction={autoSaveAction}
                                        pageIndex={pageIndex}
                                        imageSrc={page.image_path}
                                        initialPrompt={page.visual_prompt ?? ''}
                                        stylePrompt={story.metadata?.style_prompt}
                                        autoGenerate={shouldGenerateImages}
                                    />

                                    <div className="text-lg leading-snug w-full mt-3 flex-1">
                                        {isEditing ? (
                                            <PageEditor
                                                initialText={editText}
                                                onSave={(text) => handleSaveEdit(text)}
                                                onCancel={handleCancelEdit}
                                            />
                                        ) : (
                                            <ScrollArea>
                                                <div className="relative group/page max-h-36 flex-1">
                                                    {page.sentences.map((sentence) => (
                                                        <p key={sentence.id} className="flex-1">{sentence.text}</p>
                                                    ))}
                                                    <button
                                                        onClick={() => handleStartEdit(pageIndex)}
                                                        className="absolute top-0 right-0 opacity-0 group-hover/page:opacity-100 transition-all p-1 hover:bg-merino-200 rounded-full"
                                                    >
                                                        <PencilIcon size={16} />
                                                    </button>
                                                </div>
                                            </ScrollArea>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </ReactFlipBook>

                    {/* Controls */}
                    <div className="flex items-center justify-between w-full">
                        <Button onClick={() => goToPage((activePage - 1 + totalPages) % totalPages)} disabled={activePage === 0} className="button-secondary" title="Previous" suppressHydrationWarning>
                            <ArrowLeftIcon size={20} />
                        </Button>
                        <div className="flex gap-2 items-center">
                            {hasHistory && (
                                <>
                                    <Button onClick={() => undo(activePage)} disabled={!canUndo} className="button-secondary" title="Undo">
                                        <ArrowUUpLeftIcon size={18} />
                                    </Button>
                                    <Button onClick={() => redo(activePage)} disabled={!canRedo} className="button-secondary" title="Redo">
                                        <ArrowUUpRightIcon size={18} />
                                    </Button>
                                </>
                            )}
                        </div>
                        {activePage < totalPages - 1 ? (
                            <Button onClick={() => goToPage((activePage + 1) % totalPages)} className="button-secondary" title="Next">
                                <ArrowRightIcon size={20} />
                            </Button>
                        ) : (
                            <Button onClick={() => setPhase('confirmed')} className="button-primary flex items-center delay-75 hover:gap-1 gap-0 group/button">
                                <ChecksIcon size={20} />
                                <span className="max-w-0 overflow-hidden whitespace-nowrap transition-all duration-300 ease-in-out group-hover/button:max-w-40 text-sm">
                                    Confirm
                                </span>
                            </Button>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}

// PageEditor stays the same (local UI state only)
function PageEditor({ initialText, onSave, onCancel }: { initialText: string; onSave: (text: string) => void; onCancel: () => void }) {
    const [text, setText] = useState(initialText);
    return (
        <div className="flex flex-col gap-2">
            <textarea value={text} onChange={(e) => setText(e.target.value)} className="w-full h-22 px-3 py-2 border border-merino-300 rounded text-sm resize-none" autoFocus />
            <div className="flex gap-2 justify-end">
                <Button onClick={onCancel} className="button-secondary text-xs px-3 py-1">Cancel</Button>
                <Button onClick={() => onSave(text)} className="button-primary text-xs px-3 py-1">Save</Button>
            </div>
        </div>
    );
}
