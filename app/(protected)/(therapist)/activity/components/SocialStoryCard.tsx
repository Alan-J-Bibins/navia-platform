'use client';
import { ImageBrokenIcon } from '@phosphor-icons/react';
import { SocialStorySchema } from '@/app/(protected)/types';
import { Avatar } from '@base-ui/react';

export default function SocialStoryCard({
    story,
}: {
    story: SocialStorySchema;
}) {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
    return (
        <div className="flex flex-col gap-3 bg-merino-100 border border-merino-300 p-3 rounded-2xl h-full">
            <span className="text-sm text-everglade-600 uppercase tracking-wide font-medium">
                Social Story
            </span>
            <div className='flex justify-between w-full h-full'>
                <div className="flex flex-col gap-3 justify-between w-full h-full">
                    <h3 className="text-xl font-medium">{story.title}</h3>
                    <div className='flex-1 h-full'/>
                    <div className="flex gap-1 flex-wrap w-full">
                        <MetadataBadge label='Target Age' value={story.metadata?.target_age ?? 0} />
                        <MetadataBadge label='Verbal Ability' value={story.metadata?.verbal_ability ?? 0} />
                        <MetadataBadge label='Functional Word Range' value={story.metadata?.functional_word_range ?? ""} />
                        <MetadataBadge label='Target Gender' value={story.metadata?.target_gender ?? ""} />
                    </div>
                </div>

                <Avatar.Root>
                    <Avatar.Image
                        src={`${apiUrl}${story.pages[0].image_path}`}
                        className='object-cover size-50 rounded-2xl'
                    />
                    <Avatar.Fallback >
                        <div className='w-40 h-full rounded-2xl bg-merino-200 border border-merino-300 flex items-center justify-center'>
                            <ImageBrokenIcon size={48} className="text-merino-400" />
                        </div>
                    </Avatar.Fallback>
                </Avatar.Root>
            </div>
        </div>
    );
}

function MetadataBadge({ label, value }: { label: string, value: string | number }) {
    return (
        <div className="text-xs uppercase font-medium bg-everglade-600 text-pampas-50 p-1 pl-2 w-fit flex items-center gap-1 rounded-full">
            {label}
            <span className='flex font-bold items-center justify-center rounded-full text-mono p-1 px-2 bg-everglade-500 min-w-7'>
                {value}
            </span>
        </div>
    );
}
