import { fetchLearners } from "../actions"

export default function Page() {
    const learners = fetchLearners();
    return (
        <main className="flex flex-col gap-3">
        {learners && learners.map((learner) => (
        ))}
        </main>
    )
}

