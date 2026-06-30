import { fetchActivity } from "../../actions";
import { SocialStorySchema } from "../components/SocialStoryGenerator";
import SocialStoryContainer from "../components/SocialStoryContainer";
import Link from "next/link";
import { ArrowLeftIcon } from "@phosphor-icons/react/dist/ssr";

export default async function Page({
    params,
}: {
    params: Promise<{ id: string }>
}) {
    const { id } = await params
    const activity = await fetchActivity(id);
    const story = activity?.content as SocialStorySchema;

    return (
        <div className="grid grid-cols-[max-content_1fr_max-content] grid-rows-[max-content_1fr] gap-3 h-full w-full">
            <Link href={'/activity'} className="w-fit">
                <button className="button-secondary flex items-center gap-1">
                    <ArrowLeftIcon size={20} />
                    Back
                </button>
            </Link>
            <h1 className="text-4xl text-center font-medium text-merino-500">{story.title}</h1>
            <div />
            {activity && activity.type === 'social_story' && (
                <SocialStoryContainer story={story} />
            )}
        </div>
    );
}
