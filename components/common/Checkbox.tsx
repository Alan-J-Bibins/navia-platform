import { Checkbox as CheckboxPrimitive } from '@base-ui/react/checkbox';
import { CheckIcon } from '@phosphor-icons/react';
import { ComponentPropsWithoutRef } from 'react';

type CheckboxProps = ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root>;

export default function Checkbox({ className, ...props }: CheckboxProps) {
    return (
        <CheckboxPrimitive.Root
            {...props}
            className={`
                relative flex items-center justify-center w-5 h-5 rounded-md border-2 
                transition-all duration-100 outline-none select-none
                bg-transparent border-mineshaft-400 hover:border-mineshaft-500
                focus-visible:ring-2 focus-visible:ring-everglade-300 focus-visible:ring-offset-2
                data-checked:bg-everglade-500 data-checked:border-everglade-500 data-checked:hover:border-everglade-600
                cursor-pointer
                disabled:opacity-40 disabled:cursor-not-allowed
                ${className || ''}
            `}
        >
            <CheckboxPrimitive.Indicator
                className="
                    flex items-center justify-center text-merino-50
                    data-starting-style:scale-0 scale-100 data-unchecked:scale-0 data-ending-style:scale-0 
                    transition-all duration-200
                "
            >
                <CheckIcon size={16} weight="bold" />
            </CheckboxPrimitive.Indicator>
        </CheckboxPrimitive.Root>
    );
}
