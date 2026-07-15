'use client';
import { Dialog as DialogPrimitive } from '@base-ui/react/dialog';
import { XIcon } from '@phosphor-icons/react';
import { cloneElement, isValidElement, ReactElement, ReactNode } from 'react';

export default function Dialog({
    title,
    trigger,
    description,
    children,
    disabled = false,
}: {
    title: string;
    trigger: ReactNode;
    description?: string;
    children: ReactNode;
    disabled?: boolean;
}) {
    return (
        <DialogPrimitive.Root>
            <DialogPrimitive.Trigger
                disabled={disabled}
                render={(props) => {
                    if (isValidElement(trigger)) {
                        return cloneElement(trigger as ReactElement, props);
                    }
                    return <button {...props}>{trigger}</button>;
                }}
            />

            <DialogPrimitive.Portal>
                <DialogPrimitive.Backdrop
                    className="fixed inset-0 min-h-dvh bg-black/10 transition-all duration-350 backdrop-blur-xs ease-base-ui
                data-ending-style:opacity-0 data-starting-style:opacity-0"
                />
                <DialogPrimitive.Popup
                    className="fixed top-1/2 left-1/2 -mt-8 flex w-full max-w-2/3
                -translate-x-1/2 -translate-y-1/2 flex-col gap-4 bg-pampas-50  p-3 border border-merino-300 rounded-2xl 
                shadow-md shadow-black/10 transition-all duration-450
                ease-base-ui data-ending-style:scale-75 data-ending-style:opacity-0 data-ending-style:blur-2xl
                data-starting-style:scale-75 data-starting-style:opacity-0 data-starting-style:blur-2xl"
                >
                    <div className="flex flex-col gap-1">
                        <div className="flex justify-between items-center">
                            <DialogPrimitive.Title className="text-sm uppercase text-everglade-600 font-medium tracking-wide">
                                {title}
                            </DialogPrimitive.Title>
                            <DialogPrimitive.Close className="hover:bg-merino-200 p-1 rounded-2xl transition-colors">
                                <XIcon />
                            </DialogPrimitive.Close>
                        </div>
                        <DialogPrimitive.Description className="text-sm">
                            {description}
                        </DialogPrimitive.Description>

                        {children}
                    </div>
                </DialogPrimitive.Popup>
            </DialogPrimitive.Portal>
        </DialogPrimitive.Root>
    );
}
