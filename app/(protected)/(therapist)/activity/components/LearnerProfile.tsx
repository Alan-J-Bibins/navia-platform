"use client";
import { formatDateTime } from "@/lib/utils";
import { LearnerWithUser } from "../actions";
import { ReactNode } from "react";
import { Accordion } from "@base-ui/react";
import { CaretDownIcon, Icon, IdentificationCardIcon } from '@phosphor-icons/react';

export default function LearnerProfile({ data }: { data: LearnerWithUser }) {
    const joinedDate = formatDateTime(data.user?.createdAt.toString() ?? "")
    return (
        <div className="bg-merino-100 p-3 flex flex-col gap-3 rounded-2xl border border-merino-300">
            <h1 className="text-everglade-600 text-sm font-medium tracking-wide uppercase">Learner Profile</h1>
            <div className="flex gap-3 items-center">
                <div className="flex flex-col">
                    <span className="font-medium text-xl">
                        {data.user?.name}
                    </span>
                    <span className="font-medium text-mineshaft-500">
                        Joined {joinedDate.date}
                    </span>
                </div>
            </div>

            <Accordion.Root defaultValue={['identity']}>
                <AttributeAccordionItem Icon={IdentificationCardIcon} label="identity">
                    <div className="flex flex-wrap gap-6 [&_span]:text-mineshaft-500">
                        <div className="flex flex-col">
                            <span>Age</span>
                            <h6></h6>
                        </div>
                        <div className="flex flex-col">
                            <span>Gender</span>
                            <h6></h6>
                        </div>
                        <div className="flex flex-col">
                            <span>Nationality</span>
                            <h6></h6>
                        </div>
                    </div>
                </AttributeAccordionItem>
            </Accordion.Root>
        </div>
    )
}

function AttributeAccordionItem({ Icon, label, children }: { Icon: Icon, label: string, children: ReactNode }) {
    return (
        <Accordion.Item value={label} className="border-gin-500 hover:border-everglade-700 border rounded-2xl transition-all">
            <Accordion.Header>
                <Accordion.Trigger className="group text-left size-full p-3 text-everglade-700 text-sm font-medium tracking-wide uppercase">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1">
                            <Icon size={20} />
                            {label}
                        </div>
                        <CaretDownIcon size={16} className="group-data-panel-open:rotate-0 -rotate-90 transition-all" />
                    </div>
                </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Panel
                className="
    transition-all duration-300 ease-out
    /* 1. Default state: Use the Base UI variable for open height */
    h-[--base-ui-accordion-panel-height]
    
    /* 2. Overrides: Set height to 0 during mounting and unmounting phases */
    data-starting-style:h-0 
    data-ending-style:h-0
  "
            >
                <div className="p-4 pt-0 normal-case">
                    {children}
                </div>
            </Accordion.Panel>
        </Accordion.Item>
    );
}

