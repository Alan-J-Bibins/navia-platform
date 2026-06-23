"use client";
import { useState } from "react";
import { useAppForm } from "@/lib/form";
import { LearnerWithUser } from "../../actions";
import { Button } from "@base-ui/react";
import { SparkleIcon, CircleNotchIcon, BookOpenIcon, BookmarkIcon } from "@phosphor-icons/react";

interface SentenceItem {
    id: number;
    text: string;
    type: "Descriptive" | "Perspective" | "Affirming" | "Coaching";
}

interface StoryPage {
    page_number: number;
    sentences: SentenceItem[];
}

interface SocialStorySchema {
    title: string;
    pages: StoryPage[];
    target_age: number;
}

export default function SocialStoryGenerator({ learnerData }: { learnerData: LearnerWithUser }) {
    const [isLoading, setIsLoading] = useState(false);
    const [statusMessage, setStatusMessage] = useState("");
    const [story, setStory] = useState<SocialStorySchema | null>(null);
    const [error, setError] = useState<string | null>(null);

    const [activePageNumber, setActivePageNumber] = useState<number>(1);

    const form = useAppForm({
        defaultValues: {
            prompt: ''
        },
        onSubmit: async ({ value }) => {
            if (!value.prompt.trim()) return;

            setIsLoading(true);
            setStatusMessage("Connecting to generation engine...");
            setStory(null);
            setError(null);
            setActivePageNumber(1);

            try {
                const response = await fetch("http://localhost:8000/activity/social_story/", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        situation: value.prompt,
                        generate_images: false
                    }),
                });

                if (!response.ok) {
                    throw new Error(`Server returned HTTP status code ${response.status}`);
                }

                if (!response.body) {
                    throw new Error("Readable stream is unsupported or empty.");
                }

                const reader = response.body.getReader();
                const decoder = new TextDecoder("utf-8");
                let streamBuffer = "";

                while (true) {
                    const { value, done } = await reader.read();
                    if (done) break;

                    streamBuffer += decoder.decode(value, { stream: true });
                    const packets = streamBuffer.split("\n\n");
                    streamBuffer = packets.pop() || "";

                    for (const packet of packets) {
                        const cleanLine = packet.trim();
                        if (!cleanLine.startsWith("data: ")) continue;

                        try {
                            const rawData = JSON.parse(cleanLine.replace(/^data:\s*/, ""));

                            if (rawData.type === "status") {
                                setStatusMessage(rawData.message);
                            }
                            else if (rawData.type === "story") {
                                const fullStoryPayload: SocialStorySchema = JSON.parse(rawData.data);
                                setStory(fullStoryPayload);
                            }
                            else if (rawData.type === "error") {
                                setError(rawData.message || "An error occurred during generation.");
                            }
                        } catch (e) {
                            console.error("Failed parsing SSE event payload stream packet", e);
                        }
                    }
                }
            } catch (err: any) {
                setError(err.message || "Network request failure encountered.");
            } finally {
                setIsLoading(false);
                setStatusMessage("");
            }
        }
    });

    const activePage = story?.pages.find((p) => p.page_number === activePageNumber) || story?.pages[0];

    return (
        <div className="flex flex-col gap-4 w-full">
            <div className="bg-merino-100 p-3 flex flex-col gap-3 rounded-2xl border border-merino-300">
                <h1 className="text-everglade-600 text-sm font-medium tracking-wide uppercase">Story Generator</h1>
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        form.handleSubmit();
                    }}
                    className="flex items-end gap-2"
                >
                    <div className="flex-1">
                        <form.AppField name="prompt">
                            {(field) => (
                                <field.AppInput
                                    label="Scenario / Situation"
                                    placeholder="e.g., Sitting safely on the bus, washing hands before dinner..."
                                    disabled={isLoading}
                                />
                            )}
                        </form.AppField>
                    </div>
                    <Button
                        className="button-primary flex items-center gap-1 disabled:opacity-60"
                        type="submit"
                        disabled={isLoading}
                    >
                        {isLoading ? (
                            <CircleNotchIcon size={20} className="animate-spin" />
                        ) : (
                            <SparkleIcon size={20} />
                        )}
                        {isLoading ? "Processing..." : "Generate"}
                    </Button>
                </form>
                {isLoading && (
                    <div className="flex items-center gap-3 p-4  border border-merino-300 rounded-2xl text-mineshaft-600">
                        <CircleNotchIcon size={22} className="animate-spin text-everglade-600" />
                        <span className="text-sm font-medium">{statusMessage}</span>
                    </div>
                )}

                {error && (
                    <div className="p-4 bg-red-50 border border-red-200 rounded-2xl text-red-700 text-sm">
                        <p className="font-semibold">Generation Halted</p>
                        <p className="opacity-90">{error}</p>
                    </div>
                )}

                {story && (
                    <div className="flex flex-col gap-4 ">
                        {/* Header bar */}
                        <div className="flex items-center gap-2 border-b border-merino-200 pb-3">
                            <BookOpenIcon size={28} className="text-everglade-600" />
                            <div>
                                <h2 className="text-2xl font-semibold text-everglade-900">{story.title}</h2>
                            </div>
                        </div>

                        {/* Content Split view */}
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-start mt-2">

                            <div className="md:col-span-3 min-h-[300px]">
                                {activePage ? (
                                    <div className="p-5 bg-pampas-50/40 border border-merino-200 rounded-2xl flex flex-col gap-4 animate-in fade-in zoom-in-95 duration-150">
                                        <div className="flex items-center justify-between border-b border-merino-200 pb-2">
                                            <span className="text-xs font-bold uppercase tracking-wider text-everglade-700 bg-merino-200/60 px-2.5 py-1 rounded-2xl">
                                                Page {activePage.page_number} of {story.pages.length}
                                            </span>
                                        </div>
                                        <div className="flex flex-col gap-3">
                                            {activePage.sentences.map((sentence) => (
                                                <span key={sentence.id} className="text-base font-medium text-mineshaft-700 leading-relaxed flex-1">
                                                    {sentence.text}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                ) : (
                                    <div className="flex items-center justify-center h-full text-mineshaft-400 text-sm">
                                        No page selected or available.
                                    </div>
                                )}
                            </div>

                            {/* 2. Bookmark Navigation Sidebar (Right side, spanning 1 column) */}
                            <div className="md:col-span-1 flex flex-col gap-2 bg-pampas-50/50 p-3 rounded-2xl border border-merino-200 sticky top-4">
                                <div className="flex items-center gap-1.5 px-1 pb-2 border-b border-merino-200 text-everglade-700 font-semibold text-xs uppercase tracking-wider">
                                    <BookmarkIcon size={14} weight="fill" />
                                    <span>Pages</span>
                                </div>

                                <div className="flex flex-row md:flex-col gap-1.5 overflow-x-auto md:overflow-x-visible pb-2 md:pb-0 scrollbar-none">
                                    {story.pages.map((page) => {
                                        const isSelected = page.page_number === activePageNumber;
                                        return (
                                            <button
                                                key={page.page_number}
                                                type="button"
                                                onClick={() => setActivePageNumber(page.page_number)}
                                                className={`flex items-center justify-between px-3 py-2.5 text-sm font-medium rounded-2xl border text-left transition-all duration-150 whitespace-nowrap md:whitespace-normal flex-1 md:flex-initial shadow-sm ${isSelected
                                                    ? "bg-everglade-600 border-everglade-700 text-white font-semibold scale-[1.02] shadow"
                                                    : "bg-transparent border-merino-200 text-mineshaft-600 hover:bg-merino-50 hover:text-everglade-700 hover:border-merino-300"
                                                    }`}
                                            >
                                                <span>Page {page.page_number}</span>
                                                <span className={`text-[10px] ml-2 px-1.5 py-0.2 rounded-2xl font-normal ${isSelected ? "bg-everglade-800 text-merino-200" : "bg-pampas-100 text-mineshaft-400"
                                                    }`}>
                                                    {page.sentences.length} lines
                                                </span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                        </div>
                    </div>
                )}
            </div>

        </div>
    );
}
