import { AlertDialog as AlertDialogPrimitive } from "@base-ui/react";
import { cloneElement, isValidElement, ReactElement, ReactNode } from "react";

export default function AlertDialog({
    title,
    trigger,
    description,
    children,
    disabled,
    confirmText,
    onConfirm,
    isOpen,
    onOpenChange
}: {
    title: string;
    trigger: ReactNode;
    description?: string;
    children: ReactNode;
    disabled?: boolean;
    confirmText?: string;
    onConfirm?: () => void;
    isOpen?: boolean;
    onOpenChange?: () => void;
}) {
    return (
        <AlertDialogPrimitive.Root open={isOpen} onOpenChange={onOpenChange}>
            <AlertDialogPrimitive.Trigger
                disabled={disabled}
                render={(props) => {
                    if (isValidElement(trigger)) {
                        return cloneElement(trigger as ReactElement, props);
                    }
                    return <button {...props}>{trigger}</button>;
                }}
            />

            <AlertDialogPrimitive.Portal>
                <AlertDialogPrimitive.Backdrop
                    className="fixed inset-0 min-h-dvh bg-black/10 transition-all duration-350 backdrop-blur-xs ease-base-ui
                data-ending-style:opacity-0 data-starting-style:opacity-0"
                />
                <AlertDialogPrimitive.Popup
                    className="fixed top-1/2 left-1/2 -mt-8 flex max-w-1/2
                -translate-x-1/2 -translate-y-1/2 flex-col gap-4 bg-pampas-50  p-3 border border-merino-300 rounded-2xl 
                shadow-md shadow-black/10 transition-all duration-450
                ease-base-ui data-ending-style:scale-75 data-ending-style:opacity-0 data-ending-style:blur-2xl
                data-starting-style:scale-75 data-starting-style:opacity-0 data-starting-style:blur-2xl"
                >
                    <div className="flex flex-col gap-1">
                        <div className="flex justify-between items-center">
                            <AlertDialogPrimitive.Title className="text-sm uppercase text-everglade-600 font-medium tracking-wide">
                                {title}
                            </AlertDialogPrimitive.Title>
                        </div>
                        <AlertDialogPrimitive.Description className="text-sm">
                            {description}
                        </AlertDialogPrimitive.Description>

                        {children}

                        <div className="flex justify-end gap-3 items-center">
                            <AlertDialogPrimitive.Close className="button-secondary">Cancel</AlertDialogPrimitive.Close>
                            <AlertDialogPrimitive.Close className="button-primary" onClick={onConfirm}>{confirmText ? confirmText : "Confirm"}</AlertDialogPrimitive.Close>
                        </div>
                    </div>
                </AlertDialogPrimitive.Popup>
            </AlertDialogPrimitive.Portal>
        </AlertDialogPrimitive.Root>
    )
}

