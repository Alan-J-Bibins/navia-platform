import Link from 'next/link';
import { fetchLearners } from '../actions';
import LearnerProfile from '../components/LearnerProfile';
import { PlusIcon } from '@phosphor-icons/react/dist/ssr';

export default async function Page() {
    const learners = await fetchLearners();
    return (
        <main className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
                <h1 className="text-merino-500 text-4xl font-medium">
                    Learners
                </h1>
                <Link href={'/learners/create'}>
                    <button className="button-primary flex items-center gap-1">
                        <PlusIcon />
                        Create Learner
                    </button>
                </Link>
            </div>
            <div className="grid grid-cols-4 gap-3">
                {learners &&
                    learners.map((learner) => (
                        <LearnerProfile key={learner.id} data={learner} />
                    ))}
            </div>
        </main>
    );
}
