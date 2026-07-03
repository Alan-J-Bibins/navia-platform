import { Button } from '@base-ui/react';
import { fetchLearners } from '../../actions';
import LearnerProfile from '../../components/LearnerProfile';
import Link from 'next/link';
import SocialStoryGenerator from '../components/SocialStoryGenerator';
import { ArrowLeftIcon, ShuffleIcon } from '@phosphor-icons/react/dist/ssr';

export default async function Page({
    searchParams,
}: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
    const learners = await fetchLearners();
    const { learnerId } = await searchParams;

    const activeLearner =
        learners.find((l) => l.id === learnerId) ?? learners[0];

    const activeIndex = learners.findIndex((l) => l.id === activeLearner.id);
    const nextLearner =
        learners.length > 1
            ? learners[(activeIndex + 1) % learners.length]
            : null;

    return (
        <main className="flex flex-col gap-3">
            <h1 className="text-merino-500 text-4xl font-medium">
                Create Social Story
            </h1>
            <Link href={'/activity'} className="w-fit">
                <button
                    type="button"
                    className="button-primary flex items-center gap-1"
                >
                    <ArrowLeftIcon />
                    Back
                </button>
            </Link>
            {activeLearner && (
                <main className="flex gap-3">
                    <div className="w-1/4 h-full flex flex-col gap-3">
                        <LearnerProfile data={activeLearner} />
                        <div className="flex items-center gap-3">
                            <Link
                                href={
                                    nextLearner
                                        ? `/activity/create?learnerId=${nextLearner.id}`
                                        : '#'
                                }
                                className="w-full"
                            >
                                <Button
                                    className="button-secondary w-full flex items-center gap-2 justify-center"
                                    disabled={!nextLearner}
                                >
                                    <ShuffleIcon size={20} />
                                    Switch Profile
                                </Button>
                            </Link>
                        </div>
                    </div>
                    <div className="w-full">
                        <SocialStoryGenerator learnerData={activeLearner} />
                    </div>
                </main>
            )}
            {!activeLearner && (
                <div className="border border-merino-300 p-3 bg-merino-100 rounded-2xl flex items-center justify-center text-sm font-medium">
                    <span>
                        0 Learners.&nbsp;{' '}
                        <Link
                            href="/learners/create"
                            className="hover:underline"
                        >
                            Create a Learner?
                        </Link>
                    </span>
                </div>
            )}
        </main>
    );
}
