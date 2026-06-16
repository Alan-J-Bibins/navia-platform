import { ComponentPropsWithoutRef } from 'react';
import { useFieldContext } from './index';

export function TextField({
    label,
    ...inputProps
}: ComponentPropsWithoutRef<'input'> & { label: string }) {
    const field = useFieldContext<string>();

    return (
        <div className="flex flex-col gap-1 w-full">
            <label htmlFor={field.name} className="text-xl">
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
                    {field.state.meta.errors.join(', ')}
                </span>
            )}
        </div>
    );
}
