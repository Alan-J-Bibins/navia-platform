import { ScrollArea as ScrollAreaPrimitive } from "@base-ui/react";
import { ReactNode } from "react";

export default function ScrollArea({ children }: { children: ReactNode }) {
    return (
        <ScrollAreaPrimitive.Root className="size-full">
            <ScrollAreaPrimitive.Viewport className="h-full data-has-overflow-y:pr-4">
                <ScrollAreaPrimitive.Content>
                    {children}
                </ScrollAreaPrimitive.Content>
            </ScrollAreaPrimitive.Viewport>
            <ScrollAreaPrimitive.Scrollbar className="m-px flex w-1 justify-center bg-black/12 opacity-0 transition-opacity pointer-events-none data-hovering:opacity-100 data-hovering:pointer-events-auto data-scrolling:opacity-100 data-scrolling:duration-0 data-scrolling:pointer-events-auto">
                <ScrollAreaPrimitive.Thumb className="w-full bg-neutral-950" />
            </ScrollAreaPrimitive.Scrollbar>
        </ScrollAreaPrimitive.Root>

    )
}

