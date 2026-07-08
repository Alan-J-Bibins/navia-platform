import { createFormHookContexts, createFormHook } from '@tanstack/react-form';
import { AppCheckbox, AppInput, AppSelect, AppTextarea } from './components';

// 1. Generate the foundational contexts
export const { fieldContext, formContext, useFieldContext } =
    createFormHookContexts();

// 2. Pre-bind your custom UI components into a custom form hook
export const { useAppForm, withForm, withFieldGroup } = createFormHook({
    fieldContext,
    formContext,
    fieldComponents: {
        AppInput, // Registered field-level UI
        AppSelect,
        AppCheckbox,
        AppTextarea
    },
    formComponents: {},
});
