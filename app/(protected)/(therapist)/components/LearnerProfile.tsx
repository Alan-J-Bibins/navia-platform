'use client';
import { formatDateTime } from '@/lib/utils';
import { LearnerWithUser } from '../actions';
import { ReactNode } from 'react';
import { Accordion, Avatar } from '@base-ui/react';
import {
    CaretDownIcon,
    ChatsTeardropIcon,
    HandWavingIcon,
    Icon,
    IdentificationCardIcon,
    TranslateIcon,
} from '@phosphor-icons/react';

export default function LearnerProfile({ data }: { data: LearnerWithUser }) {
    const joinedDate = formatDateTime(data.user?.createdAt.toString() ?? '');
    return (
        <div className="bg-merino-100 p-3 flex flex-col gap-3 rounded-2xl border border-merino-300 h-full">
            <h1 className="text-everglade-600 text-sm font-medium tracking-wide uppercase">
                Learner Profile
            </h1>
            <div className="flex gap-3 items-center">
                <LearnerAvatar
                    fallback={
                        data.user?.name
                            .split(' ')
                            .map((word) => word.charAt(0))
                            .join('') ?? ''
                    }
                />
                <div className="flex flex-col">
                    <span className="font-medium text-xl">
                        {data.user?.name}
                    </span>
                    <span className="font-medium text-mineshaft-500">
                        Joined {joinedDate.date}
                    </span>
                </div>
            </div>

            <Accordion.Root
                multiple
                defaultValue={['identity']}
                className={
                    'flex flex-col gap-3 [&_span]:text-gin-500 [&_span]:text-sm [&_span]:font-medium'
                }
            >
                <AttributeAccordionItem
                    Icon={IdentificationCardIcon}
                    label="identity"
                >
                    <div className="flex flex-wrap gap-6">
                        <div className="flex flex-col">
                            <span>Age</span>
                            <h6>{data.age}</h6>
                        </div>
                        <div className="flex flex-col">
                            <span>Gender</span>
                            <h6>{data.gender}</h6>
                        </div>
                        <div className="flex flex-col">
                            <span>Nationality</span>
                            <h6>{data.nationality}</h6>
                        </div>
                    </div>
                </AttributeAccordionItem>
                <AttributeAccordionItem Icon={TranslateIcon} label="language">
                    <div className="flex flex-wrap gap-6">
                        <div className="flex flex-col">
                            <span>Primary Language</span>
                            <h6>{data.primaryLanguage}</h6>
                        </div>
                        <div className="flex flex-col">
                            <span>Secondary Language</span>
                            <h6>{data.secondaryLanguage ?? 'None'}</h6>
                        </div>
                    </div>
                </AttributeAccordionItem>
                <AttributeAccordionItem
                    Icon={ChatsTeardropIcon}
                    label="communication"
                >
                    <div className="flex flex-wrap gap-6">
                        <div className="flex flex-col">
                            <span>Verbal Ability</span>
                            <h6>{data.verbalAbility}</h6>
                        </div>
                        <div className="flex flex-col">
                            <span>Functional Word Range</span>
                            <h6>{data.functionalWordRange}</h6>
                        </div>
                    </div>
                </AttributeAccordionItem>
                <AttributeAccordionItem Icon={HandWavingIcon} label="sensory">
                    <div className="flex flex-wrap gap-6">
                        <div className="flex flex-col w-full">
                            <span>Triggers</span>
                            {!!data.sensoryTriggers && (
                                <KeyValueTable
                                    data={
                                        data.sensoryTriggers as Record<
                                            string,
                                            string
                                        >
                                    }
                                />
                            )}
                        </div>
                    </div>
                </AttributeAccordionItem>
            </Accordion.Root>
        </div>
    );
}

function AttributeAccordionItem({
    Icon,
    label,
    children,
}: {
    Icon?: Icon;
    label: string;
    children: ReactNode;
}) {
    return (
        <Accordion.Item
            value={label}
            className="border-gin-500 hover:border-everglade-700 border rounded-2xl transition-all"
        >
            <Accordion.Header>
                <Accordion.Trigger className="group text-left size-full p-3 text-everglade-700 text-sm font-medium tracking-wide uppercase">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1">
                            {Icon && <Icon size={20} />}
                            {label}
                        </div>
                        <CaretDownIcon
                            size={16}
                            className="group-data-panel-open:rotate-0 -rotate-90 transition-all"
                        />
                    </div>
                </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Panel
                className="
                    overflow-hidden transition-all duration-300 ease-out h-[var(--accordion-panel-height)] 
                    data-starting-style:h-0 
                    data-ending-style:h-0
                "
            >
                <div className="p-4 pt-0 normal-case">{children}</div>
            </Accordion.Panel>
        </Accordion.Item>
    );
}

function KeyValueTable({ data }: { data: Record<string, string> }) {
    return (
        <div className="overflow-hidden rounded-lg border border-gin-400">
            <table className="w-full text-sm">
                <tbody className="w-full">
                    {Object.entries(data).map(([key, value], id) => (
                        <tr
                            key={key}
                            className={`last:border-b-0 border-b border-b-gin-400 w-full ${id % 2 == 0 ? 'bg-gin-300' : 'bg-gin-200'}`}
                        >
                            <td className="font-medium px-2 border-gin-400">
                                {key}
                            </td>
                            <td className="px-2">{value}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

function LearnerAvatar({
    imageSrc,
    fallback,
}: {
    imageSrc?: string;
    fallback: string;
}) {
    return (
        <Avatar.Root
            className="bg-merino-200 border border-merino-300 size-10 flex justify-center items-center rounded-3xl text-everglade-700 
        uppercase font-bold"
        >
            <Avatar.Image src={imageSrc} />
            <Avatar.Fallback>{fallback}</Avatar.Fallback>
        </Avatar.Root>
    );
}
