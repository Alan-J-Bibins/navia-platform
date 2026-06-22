import { ComponentPropsWithoutRef } from 'react';
import { useFieldContext } from './index';
import { Select } from '@base-ui/react';
import { CaretUpDownIcon, CheckIcon } from '@phosphor-icons/react';

export function AppInput({
    label,
    ...inputProps
}: ComponentPropsWithoutRef<'input'> & { label: string }) {
    const field = useFieldContext<string>();

    return (
        <div className="flex flex-col gap-1 w-full">
            <label htmlFor={field.name} className="uppercase tracking-wide font-medium text-sm text-everglade-700">
                {label}
            </label>
            <input
                name={field.name}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
                className="input-alphanumeric-field"
                {...inputProps}
            />
            {field.state.meta.errors.length > 0 && (
                <span className="text-xs text-red-500 w-full">
                    {field.state.meta.errors.map((error) => {
                        if (typeof error === 'object' && error !== null && 'message' in error) {
                            return (error as { message: string }).message;
                        }
                        return String(error);
                    }).join(', ')}
                </span>
            )}
        </div>
    );
}

export function AppSelect({
    label,
    options,
    ...props
}: Omit<ComponentPropsWithoutRef<typeof Select.Root>, 'children'> & {
    label: string;
    options: { label: string; value: string }[]
}) {
    const field = useFieldContext<string | null>(); // Support initial null states if necessary

    return (
        <div className="flex flex-col gap-1 w-full">
            <label className="uppercase tracking-wide font-medium text-sm text-everglade-700">
                {label}
            </label>

            <Select.Root
                value={field.state.value ?? ''} // Ensure it doesn't complain about null passing down to HTML attributes
                onValueChange={(value) => field.handleChange(value)}
                {...props}
            >
                <Select.Trigger className="input-alphanumeric-field flex items-center justify-between w-full">
                    <Select.Value placeholder={label} />
                    <Select.Icon>
                        <CaretUpDownIcon />
                    </Select.Icon>
                </Select.Trigger>

                <Select.Portal>
                    <Select.Positioner sideOffset={4}>
                        <Select.Popup className="translate-y-10 bg-merino-200 border border-gray-200 rounded-xl shadow-lg p-1 z-50">
                            <Select.List>
                                {options.map((option) => (
                                    <Select.Item
                                        key={option.value}
                                        value={option.value}
                                        className="flex items-center gap-2 px-3 py-2 text-sm rounded-xl cursor-pointer transition-all
                                        hover:bg-merino-100 focus:bg-merino-100 outline-none select-none"
                                    >
                                        <Select.ItemText>{option.label}</Select.ItemText>
                                    </Select.Item>
                                ))}
                            </Select.List>
                        </Select.Popup>
                    </Select.Positioner>
                </Select.Portal>
            </Select.Root>

            {field.state.meta.errors.length > 0 && (
                <span className="text-xs text-red-500 w-full">
                    {field.state.meta.errors.map((error) => {
                        if (typeof error === 'object' && error !== null && 'message' in error) {
                            return (error as { message: string }).message;
                        }
                        return String(error);
                    }).join(', ')}
                </span>
            )}
        </div>
    );
}
