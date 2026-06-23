import Link from "next/link";
import { fetchLearner } from "../../actions";
import LearnerProfile from "../../components/LearnerProfile";
import SocialStoryGenerator from "../components/SocialStoryGenerator";

export default async function Page({
    params,
}: {
    params: Promise<{ id: string }>
}) {
    const { id } = await params
    const learnerData = await fetchLearner(id);
    return (
        <>
            <Link href={"/activity"}>
                <button type="button" className="button-primary flex items-center gap-1 mb-4">
                    Back
                </button>
            </Link>
            {learnerData && (
                <main className="flex gap-3">
                    <div className="w-1/3 h-full">
                        <LearnerProfile
                            data={learnerData}
                        />
                    </div>
                    <div className="w-2/3">
                        <SocialStoryGenerator
                            learnerData={learnerData}
                        />
                    </div>
                </main>
            )}
        </>
    );
}
