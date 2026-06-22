import { Button } from "@base-ui/react";
import { fetchLearners } from "./actions"
import LearnerProfile from "./components/LearnerProfile";
import Link from "next/link";

export default async function Page() {
    const learnerData = await fetchLearners();
    console.log("[app/(protected)/(therapist)/activity/page.tsx:6] learnerData = ", learnerData)
    return (
        <main className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
                <h1 className="text-merino-500 text-4xl font-medium">Select Learner</h1>
                <Link href="/learner/create">
                    <Button className="button-primary">Create Learner</Button>
                </Link>
            </div>
            {learnerData && (
                <span className="text-mineshaft-500">
                    {learnerData.length} Learners
                </span>
            )}
            <div className="grid grid-cols-4 gap-3">
                {learnerData && learnerData.map((learner) => (
                    <LearnerProfile key={learner.id} data={learner} />
                ))}
            </div>
        </main>
    )
}
