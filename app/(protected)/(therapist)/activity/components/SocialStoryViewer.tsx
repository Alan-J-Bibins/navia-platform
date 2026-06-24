"use client";
import { useState } from "react";
import { SocialStorySchema } from "./SocialStoryGenerator";
import { BookIcon } from "@phosphor-icons/react";
import { Button } from "@base-ui/react";

export default function SocialStoryViewer({ story }: { story: SocialStorySchema }) {
    const [activePage, setActivePage] = useState(0);
    const [flippingPage, setFlippingPage] = useState<number | null>(null);
    const [flipDirection, setFlipDirection] = useState<'forward' | 'backward'>('forward');
    const totalPages = story.pages.length;

    const goToPage = (newPage: number, direction: 'forward' | 'backward') => {
        setFlipDirection(direction);
        setFlippingPage(activePage);
        setTimeout(() => {
            setActivePage(newPage);
            setFlippingPage(null);
        }, 600);
    };

    const incrementActivePage = () => {
        const nextPage = (activePage + 1) % totalPages;
        goToPage(nextPage, 'forward');
    };

    const decrementActivePage = () => {
        const prevPage = (activePage - 1 + totalPages) % totalPages;
        goToPage(prevPage, 'backward');
    };

    return (
        <div className="flex h-full w-full gap-3">
            {/* Sidebar - unchanged */}
            <div className="flex flex-col gap-3 p-3 border h-fit border-merino-300 bg-merino-100 rounded-2xl">
                <div className="text-everglade-600 flex items-center gap-1">
                    <BookIcon size={20} />
                    <h4 className="text-sm uppercase font-medium tracking-wide">Pages</h4>
                </div>
                <div className="flex flex-col gap-1">
                    {Array.from({ length: totalPages }, (_, index) => (
                        <button
                            key={index}
                            onClick={() => {
                                const direction = index > activePage ? 'forward' : 'backward';
                                goToPage(index, direction);
                            }}
                            className={`px-3 py-1.5 rounded-2xl border border-merino-300 text-sm font-medium transition-colors text-nowrap
                                ${activePage === index ? 'bg-everglade-600 text-merino-100' : 'text-everglade-800 hover:bg-merino-200'}`}
                        >
                            Page {index + 1}
                        </button>
                    ))}
                </div>
            </div>

            {/* Book viewer */}
            <div className="flex flex-col justify-start items-center gap-3 w-full">
                <h1 className="text-4xl text-center font-medium text-merino-500">{story.title}</h1>

                {/* 3D Book Container */}
                <div className="relative min-w-96 min-h-70 [perspective:1000px]">
                    {story.pages.map((page, index) => {
                        const isFlipping = flippingPage === index;
                        const isCurrentPage = activePage === index;
                        
                        // Calculate rotation for each page
                        let rotation = 0;
                        if (isFlipping) {
                            rotation = flipDirection === 'forward' ? -180 : 180;
                        } else if (!isCurrentPage) {
                            rotation = index < activePage ? -180 : 0;
                        }

                        return (
                            <div
                                key={index}
                                className={`absolute inset-0 transition-transform duration-600 ease-in-out 
                                    [transform-style:preserve-3d] 
                                    [transform-origin:left_center]
                                    ${isFlipping ? 'z-20' : isCurrentPage ? 'z-10' : 'z-0'}`}
                                style={{ transform: `rotateY(${rotation}deg)` }}
                            >
                                {/* Front face of page */}
                                <div className="absolute inset-0 border border-merino-300 bg-white rounded-lg p-6 
                                    [backface-visibility:hidden]
                                    shadow-lg">
                                    <div className="flex flex-col gap-2">
                                        {page.sentences.map((sentence) => (
                                            <p key={sentence.id} className="text-everglade-800">
                                                {sentence.text}
                                            </p>
                                        ))}
                                    </div>
                                </div>

                                {/* Back face of page (visible during flip) */}
                                <div className="absolute inset-0 border border-merino-300 bg-merino-50 rounded-lg 
                                    [backface-visibility:hidden] 
                                    [transform:rotateY(180deg)]
                                    shadow-lg">
                                    {/* Optional: add page texture or leave blank */}
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div className="flex-1" />
                <div className="flex items-center justify-between w-full">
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
