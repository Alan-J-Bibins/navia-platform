import { Menu as MenuPrimitive } from '@base-ui/react/menu';
import { cloneElement, isValidElement, ReactElement, ReactNode } from 'react';

type PositionerProps = React.ComponentProps<typeof MenuPrimitive.Positioner>;

export default function Menu({
    items,
    trigger,
    disabled,
    positionerProps
}: {
    items: { label: string, onClick: () => void }[],
    trigger: ReactNode,
    disabled?: boolean,
    positionerProps?: PositionerProps
}) {
    return (
        <MenuPrimitive.Root>
            <MenuPrimitive.Trigger
                disabled={disabled}
                render={(props) => {
                    if (isValidElement(trigger)) {
                        return cloneElement(trigger as ReactElement, props);
                    }
                    return <button {...props}>{trigger}</button>;
                }}
            />
            <MenuPrimitive.Portal>
                <MenuPrimitive.Positioner className="outline-hidden" {...positionerProps}>
                    <MenuPrimitive.Popup className="relative origin-[var(--transform-origin)] border border-merino-300 rounded-2xl
                    bg-merino-100 py-1 shadow-md shadow-black/20
                    outline-hidden transition-all duration-150 ease-out blur-0
                    data-ending-style:scale-95  data-ending-style:opacity-0 data-ending-style:blur-md
                    data-starting-style:scale-[0.98] data-starting-style:opacity-0">
                        {items.map((item) => (
                            <MenuPrimitive.Item key={item.label} className={itemClass} onClick={item.onClick}>{item.label}</MenuPrimitive.Item>
                        ))}
                    </MenuPrimitive.Popup>
                </MenuPrimitive.Positioner>
            </MenuPrimitive.Portal>
        </MenuPrimitive.Root>
    );
}

const itemClass =
    `flex cursor-default py-2 pr-8 pl-4 text-sm leading-4 outline-hidden select-none
data-highlighted:relative data-highlighted:z-0 data-highlighted:text-white 
data-highlighted:before:absolute data-highlighted:before:inset-x-1 data-highlighted:before:inset-y-0 
data-highlighted:before:z-[-1] data-highlighted:before:bg-merino-400 data-highlighted:before:rounded-2xl
data-highlighted:before:content-[''] data-disabled:text-neutral-500 `;
