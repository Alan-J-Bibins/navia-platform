"use client";
import { useRef, useState } from "react";
import { SocialStorySchema } from "./SocialStoryGenerator";
import { BookIcon } from "@phosphor-icons/react";
import { ReactFlipBook } from '@vuvandinh203/react-flipbook';
import { Button } from "@base-ui/react";

export default function SocialStoryViewer({ story }: { story: SocialStorySchema }) {
    const [activePage, setActivePage] = useState(0); // 0-indexed
    const flipBookRef = useRef(null);
    const totalPages = story.pages.length;

    const goToPage = (pageIndex: number) => {
        // Only call the imperative flip method. 
        // Let 'onPageChange' handle setting the state to avoid race conditions.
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
                            onClick={() => goToPage(index)} // FIX 1: Pass 0-based index directly
                            className={`px-3 py-1.5 rounded-2xl border border-merino-300 text-sm font-medium transition-colors text-nowrap
                                ${activePage === index ? 'bg-everglade-600 text-merino-100' : 'text-everglade-800 hover:bg-merino-200'}`}
                        >
                            Page {index + 1} {/* Kept 1-indexed purely for UI presentation */}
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
                        usePortrait={false}
                        flippingTime={850}
                        drawShadow={true}
                        maxShadowOpacity={0.2}
                        height={450}
                        size="fixed"
                        currentPage={activePage}
                        onPageChange={(page) => setActivePage(page)}
                        showCover={false}
                        showPageCorners={false}
                    >
                        {story.pages.map((page, index) => (
                            <div key={index} className="border border-merino-300 min-w-96 h-60 rounded-2xl bg-pampas-100 p-6 flex items-center flex-col justify-center">
                                <div className="h-72 border border-merino-300 rounded-2xl" />
                                <div>
                                    {page.sentences.map((sentence) => (
                                        <p key={sentence.id}>{sentence.text}</p>
                                    ))}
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
                    <Button onClick={incrementActivePage} className="button-secondary">
                        Next
                    </Button>
                </div>
            </div>
        </div>
    );
}
