import Link from "next/link";
import { fetchActivity } from "../../actions";
import { ArrowLeftIcon } from "@phosphor-icons/react/dist/ssr";
import { SocialStorySchema } from "../components/SocialStoryGenerator";
import SocialStoryViewer from "../components/SocialStoryViewer";

export default async function Page({
    params,
}: {
    params: Promise<{ id: string }>
}) {
    const { id } = await params
    const activity = await fetchActivity(id);
    const story = activity?.content as SocialStorySchema;
    return (
        <>
            <Link href={"/activity"}>
                <button type="button" className="button-primary flex items-center gap-1 mb-4">
                    <ArrowLeftIcon />
                    Back
                </button>
            </Link>

            {activity && activity.type === 'social_story' && (
                <SocialStoryViewer story={story} />
            )}

        </>
    );
}
