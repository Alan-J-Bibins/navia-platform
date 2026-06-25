import { fetchActivity } from "../../actions";
import { SocialStorySchema } from "../components/SocialStoryGenerator";
import SocialStoryViewer from "../components/SocialStoryViewer";
import SocialStoryEvaluator from "../components/SocialStoryEvaluator";

export default async function Page({
    params,
}: {
    params: Promise<{ id: string }>
}) {
    const { id } = await params
    const activity = await fetchActivity(id);
    const story = activity?.content as SocialStorySchema;
    return (
        <div className="flex gap-3 h-full overflow-hidden">
            {activity && activity.type === 'social_story' && (
                <SocialStoryViewer story={story} />
            )}
            {activity && activity.type === 'social_story' && (
                <SocialStoryEvaluator story={story} />
            )}
        </div>
    );
}
