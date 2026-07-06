import { deleteActivity, fetchActivity, updateActivity } from '../../actions';
import { SocialStorySchema } from "@/app/(protected)/types"
import SocialStoryContainer from '../components/SocialStoryContainer';
import Link from 'next/link';
import { ArrowLeftIcon } from '@phosphor-icons/react/dist/ssr';
import { redirect } from 'next/navigation';

export default async function Page({
    params,
    searchParams
}: {
    params: Promise<{ id: string }>;
    searchParams: Promise<{ generateImages?: string }>;
}) {
    const { id } = await params;
    const { generateImages } = await searchParams;
    const activity = await fetchActivity(id);
    const story = activity?.content as SocialStorySchema;

    const shouldGenerateImages = generateImages === 'true'

    const discardAction = async () => {
        'use server';
        console.log('BUTTON CALLED');
        await deleteActivity(id);
        redirect('/activity');
    };

    const publishAction = async (story: SocialStorySchema) => {
        'use server';
        console.log('PUBLISHING');
        await updateActivity(id, story);
        redirect('/activity');
    };

    const autoSaveAction = async (story: SocialStorySchema) => {
        'use server';
        await updateActivity(id, story);
    };


    return (
        <div className="grid grid-cols-[max-content_1fr_1fr_max-content] grid-rows-[max-content_1fr] gap-3 h-full w-full">
            <Link href={'/activity'} className="w-fit">
                <button className="button-secondary flex items-center gap-1">
                    <ArrowLeftIcon size={20} />
                    Back
                </button>
            </Link>
            <h1 className="text-4xl text-center font-medium col-span-2 text-merino-500">
                {story.title}
            </h1>
            <div />
            {activity && activity.type === 'social_story' && (
                <SocialStoryContainer
                    story={story}
                    generateImages={shouldGenerateImages}
                    discardAction={discardAction}
                    publishAction={publishAction}
                    autoSaveAction={autoSaveAction}
                />
            )}
        </div>
    );
}
