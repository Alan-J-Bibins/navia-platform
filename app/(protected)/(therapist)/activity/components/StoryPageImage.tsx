'use client';
import { Button } from '@base-ui/react';
import { ImageSquareIcon } from '@phosphor-icons/react';
import Image from 'next/image';
import { useSingleImageGeneration } from '../../hooks/useSingleImageGeneration';

export default function StoryPageImage({
    pageIndex,
    imageSrc,
    initialPrompt,
}: {
    pageIndex: number;
    imageSrc?: string;
    initialPrompt: string;
}) {
    const { generate } = useSingleImageGeneration(pageIndex);

    return (
        <div className="min-h-72 rounded-2xl border border-merino-300 w-full flex items-center justify-center">
            {imageSrc ? (
                <Image src={imageSrc} alt={initialPrompt} height={600} width={600} className="flex-1" />
            ) : (
                <div className="w-full h-full flex flex-col items-center justify-center gap-3">
                    <ImageSquareIcon size={64} weight="fill" />
                    <Button className="button-primary" onClick={() => generate(initialPrompt)}>
                        Generate Image
                    </Button>
                </div>
            )}
        </div>
    );
}
