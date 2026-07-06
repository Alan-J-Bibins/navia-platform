'use client';
import { UserCircleDashedIcon } from '@phosphor-icons/react';
import { SocialStorySchema } from '@/app/(protected)/types';

export default function SocialStoryCard({
    story,
}: {
    story: SocialStorySchema;
}) {
    return (
        <div className="flex flex-col gap-3 bg-merino-100 border border-merino-300 p-3 rounded-2xl">
            <span className="text-sm text-everglade-600 uppercase tracking-wide font-medium">
                Social Story
            </span>
            <h3 className="text-xl font-medium">{story.title}</h3>
            <div className="flex items-center gap-1">
                <UserCircleDashedIcon size={20} />
                Target Age:
                {story.target_age}
            </div>
        </div>
    );
}
