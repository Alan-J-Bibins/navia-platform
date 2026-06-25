"use client";
import { ScrollArea } from '@base-ui/react';
import { Dialog } from '@base-ui/react/dialog';
import { InfoIcon, XIcon } from '@phosphor-icons/react';
import Markdown from 'react-markdown';

export default function EvaluationCriteriaDialog() {

    return (
        <Dialog.Root>
            <Dialog.Trigger className="flex items-center gap-1 text-sm border-b border-b-transparent text-mineshaft-700
            transition-all hover:border-b-mineshaft-700">
                <InfoIcon />
                Evaluation Criteria
            </Dialog.Trigger>
            <Dialog.Portal>
                <Dialog.Backdrop className="fixed inset-0 min-h-dvh bg-black/10 transition-all duration-350 backdrop-blur-xs ease-base-ui
                data-ending-style:opacity-0 data-starting-style:opacity-0" />
                <Dialog.Popup className="fixed top-1/2 left-1/2 -mt-8 flex max-w-1/2
                -translate-x-1/2 -translate-y-1/2 flex-col gap-4 bg-pampas-50  p-3 border border-merino-300 rounded-2xl 
                shadow-md shadow-black/10 transition-all duration-450
                ease-base-ui data-ending-style:scale-75 data-ending-style:opacity-0 data-ending-style:blur-2xl
                data-starting-style:scale-75 data-starting-style:opacity-0 data-starting-style:blur-2xl">
                    <div className="flex flex-col gap-1">
                        <div className='flex justify-between items-center'>
                            <Dialog.Title className="text-sm uppercase text-everglade-600 font-medium tracking-wide">Evaluation Criteria</Dialog.Title>
                            <Dialog.Close className="hover:bg-merino-200 p-1 rounded-2xl transition-colors">
                                <XIcon />
                            </Dialog.Close>
                        </div>
                        <Dialog.Description className="text-sm">How do we evaluate a Social Story?</Dialog.Description>

                        <div className='h-96 w-full'>
                            <CriteriaText />
                        </div>
                    </div>
                </Dialog.Popup>
            </Dialog.Portal>
        </Dialog.Root>
    )
}

function CriteriaText() {
    const criteria = `
## THE CAROL GRAY 10.4 FRAMEWORK CRITERIA
1. **The Social Story Goal (Criterion 1):** The primary objective must be to share accurate, meaningful information in a patient, respectful, and reassuring tone. It must NOT be written to demand, command, or force compliance or behavior change. It is about understanding, not compliance.
2. **Two-Part Discovery (Criterion 2):** The narrative must reflect a deep understanding of the child's perspective and the specific contextual challenges of the situation. 
3. **Three Parts (Criterion 3):** The story must have an absolute structural arc:
   - A descriptive, positive, or neutral Title.
   - An Introduction that introduces the topic and setting.
   - A Body that provides details and adds context.
   - A Conclusion that summarizes and provides safe reassurance.
4. **Tailored Formatting (Criterion 4):** The syntax, text length, and vocabulary density must be optimized for the developmental age and language level of an autistic child.
5. **The Social Story Chime / Voicing (Criterion 5):** 
   - Must be written exclusively in the **First Person (I, we)** or **Third Person (he, she, they, the children)**.
   - **CRITICAL FAIL TRIGGER:** Any use of the **Second Person (You, your)** is an automatic failure of this criterion. "You" feels accusatory and demanding to an autistic child.
   - The tone must be entirely positive and matter-of-fact. Completely avoid authoritarian or absolute constraint words: "must", "should", "have to", "always", "never", "bad", or "naughty".
6. **Guided by 6 Questions (Criterion 6):** The narrative must clearly answer: Who, What, When, Where, Why, and How. The "Why" (the social rationale behind an expectation) is the most critical component.
7. **Sentence Types (Criterion 7):** The story should predominantly use:
   - *Descriptive Sentences:* These sentences describe the facts relating to the situation in a clear and
    objective way. They are free of opinions or assumptions and can share information that “everybody
    knows” (but that may not be obvious to an autistic child). Examples include: ‘Adults and children
    wash to keep clean and smell fresh’, or ‘Everyone needs to see a doctor from time to time’
   - *Perspective Sentences:* These are sentences describe people’s thoughts, feelings or beliefs.
    They can be particularly helpful for autistic children who can have difficulties understanding that
    other people may not have the same thoughts and feelings as them. Examples of perspective
    sentences include: ‘Many people enjoy going to the cinema’, or ‘When I try my best my mum feels
    very proud of me’.
   - *Coaching Sentences (3 types):*
        i. Sentences that describe or suggest responses for the child (e.g. ‘I will try to put my hand up when I want to speak to my teacher in class’)
        ii. Sentences that suggest or describe responses for the caregiver (e.g. ‘Mrs XX can help me to use the soap when I am washing my hands’)
        iii. Sentences that are developed by the child themselves (e.g. ‘I can draw in my special drawing book when I am feeling sad.’)
   - *Affirming Sentences:* These are positive phrases that enhance the meaning of another sentence or reinforce a key point.
   Examples include: ‘this is okay’; ‘this is very important’.
   - *Partial Sentences:* These are sentences with missing words included to help establish the child’s level of understanding.
8. **The 10.4 Social Story Formula (Criterion 8):** This is a strict mathematical requirement. Calculate the number of descriptive/informative sentences versus coaching sentences.
   - **Formula:** (Descriptive + Perspective + Affirming) / Coaching >= 4
   - There must be at least 4 sentences that describe (ie. Descriptive, Perspective or Affirming) for every ONE Coaching sentence. If there are 0 Coaching sentences, that is acceptable and passes the formula automatically.
   - **CRITICAL:** Only 1 coaching sentence is allowed in a social story.
   - **CRITICAL:** The title of the story is included in the count of Descriptive sentences.
9. **Literal Accuracy (Criterion 9):** Words must mean exactly what they say. Absolutely no idioms, metaphors, figures of speech, or sarcasm (e.g., fail if you see "take a seat", "hold your horses", or "in a split second").
10. **Implementation Design (Criterion 10):** The text must be structured in a way that naturally allows a parent or educator to introduce, review, and patiently fade the story out over time.
    `;

    return (
        <ScrollArea.Root className="h-full w-full">
            <ScrollArea.Viewport className="h-full pr-4">
                <ScrollArea.Content className="flex flex-col gap-4 markdown">
                    <Markdown>{criteria}</Markdown>
                </ScrollArea.Content>
            </ScrollArea.Viewport>
            <ScrollArea.Scrollbar className="m-px flex w-1 justify-center bg-black/12 opacity-0 transition-opacity pointer-events-none data-hovering:opacity-100 data-hovering:pointer-events-auto data-scrolling:opacity-100 data-scrolling:duration-0 data-scrolling:pointer-events-auto">
                <ScrollArea.Thumb className="w-full bg-neutral-950" />
            </ScrollArea.Scrollbar>
        </ScrollArea.Root>
    );
}
