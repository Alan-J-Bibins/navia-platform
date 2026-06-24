"use client";
import { useState } from "react";
import { SocialStorySchema } from "./SocialStoryGenerator";
import { BookIcon } from "@phosphor-icons/react";
import { Button } from "@base-ui/react";

export default function SocialStoryViewer({ story }: { story: SocialStorySchema }) {
    const [activePage, setActivePage] = useState(0);
    const totalPages = story.pages.length;

    const incrementActivePage = () => {
        setActivePage((prev) => (prev + 1) % totalPages);
    }

    const decrementActivePage = () => {
        setActivePage((prev) => (prev - 1 + totalPages) % totalPages);
    }
    return (
        <div className="flex h-full w-full gap-3">
            <div className="flex flex-col gap-3 p-3 border h-fit border-merino-300 bg-merino-100 rounded-2xl">
                <div className="text-everglade-600 flex items-center gap-1">
                    <BookIcon size={20} />
                    <h4 className="text-sm uppercase font-medium tracking-wide">Pages</h4>
                </div>

                <div className="grid grid-cols-2 gap-3">
                    {Array.from({ length: totalPages }, (_, index) => {
                        const pageNumber = index;
                        return (
                            <button
                                key={pageNumber}
                                onClick={() => setActivePage(pageNumber)}
                                className={`px-3 py-1.5 rounded-2xl border border-merino-300 text-sm font-medium transition-colors ${activePage === pageNumber
                                    ? 'bg-everglade-600 text-merino-100'
                                    : 'text-everglade-800 hover:bg-merino-200'
                                    }`}
                            >
                                {pageNumber + 1}
                            </button>
                        );
                    })}

                </div>
            </div>
            <div className="flex flex-col justify-start items-center gap-3 w-full">
                <h1 className="text-4xl text-center font-medium text-merino-500">{story.title}</h1>
                <div
                    className="border border-merino-300 min-w-96 min-h-70"
                />
                <div>
                    {story.pages[activePage].sentences.map((sentence) => (
                        <p key={sentence.id}>{sentence.text}</p>
                    ))}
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
    )
}

