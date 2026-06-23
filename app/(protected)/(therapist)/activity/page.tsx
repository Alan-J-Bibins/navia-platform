import { Button } from "@base-ui/react";
import { fetchLearners } from "../actions"
import LearnerProfile from "../components/LearnerProfile";
import Link from "next/link";
import SocialStoryGenerator from "./components/SocialStoryGenerator";

export default async function Page({ searchParams }: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {
    const learners = await fetchLearners();
    const { id } = await searchParams;

    const activeLearner =
        learners.find((l) => l.id === id) ?? learners[0];

    const activeIndex = learners.findIndex((l) => l.id === activeLearner.id);
    const prevLearner = activeIndex > 0 ? learners[activeIndex - 1] : null;
    const nextLearner = activeIndex < learners.length - 1 ? learners[activeIndex + 1] : null;

    return (

        <main className="flex flex-col gap-3">
            <h1 className="text-merino-500 text-4xl font-medium">Create Social Story</h1>
            {activeLearner && (
                <main className="flex gap-3">
                    <div className="w-1/4 h-full flex flex-col gap-3">
                        <LearnerProfile
                            data={activeLearner}
                        />
                        <div className="flex items-center gap-3">
                            {prevLearner && (
                                <Link href={`/activity?id=${prevLearner.id}`}>
                                    <Button className="button-secondary">Previous</Button>
                                </Link>
                            )}
                            <div className="flex-1"/>
                            {nextLearner && (
                                <Link href={`/activity?id=${nextLearner.id}`}>
                                    <Button className="button-secondary">Next</Button>
                                </Link>
                            )}
                        </div>
                    </div>
                    <div className="w-full">
                        <SocialStoryGenerator
                            learnerData={activeLearner}
                        />
                    </div>
                </main>
            )}
        </main>
    );
}
