'use client';
import { useAppForm } from '@/lib/form';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import z from 'zod';
import { registerLearner } from './actions';
import { Button } from '@base-ui/react';
import { ArrowLeftIcon, PlusIcon } from '@phosphor-icons/react';
import Link from 'next/link';

const VERBAL_ABILITIES = [
    'non-verbal',
    'minimal-verbal',
    'verbal',
    'fluent',
] as const;
const FUNCTIONAL_WORD_RANGES = ['0', '1-20', '21-100', '100+'] as const;

const createLearnerSchema = z
    .object({
        email: z.string().email('Invalid email address'),
        password: z.string().min(8, 'Password must be at least 8 characters'),
        confirmPassword: z.string(),
        name: z.string().min(1, 'Name is required'),
        age: z.coerce.number().min(3, 'Minimum age is 3'),
        gender: z.enum(['male', 'female'], {
            required_error: 'Gender is required',
        }),
        nationality: z.string().min(1, 'Nationality is required'),
        primaryLanguage: z.string().min(1, 'Primary language is required'),
        secondaryLanguage: z.string().optional().nullable(),
        functionalWordRange: z.enum(FUNCTIONAL_WORD_RANGES, {
            required_error: 'Functional word range is required',
        }),
        sensoryTriggers: z
            .array(
                z.object({
                    category: z.string().min(1, 'Category name required'),
                    trigger: z.string().min(1, 'Trigger description required'),
                }),
            )
            .nullable(),
        verbalAbility: z.enum(VERBAL_ABILITIES).nullable(),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: 'Passwords do not match',
        path: ['confirmPassword'],
    });

export default function Page() {
    const router = useRouter();

    const mutation = useMutation({
        mutationFn: async (
            data: React.ComponentProps<typeof registerLearner>[0],
        ) => {
            await registerLearner(data);
        },
        onSuccess: () => {
            toast.success('Learner registered successfully');
            router.push('/activity');
        },
        onError: (error) => {
            toast.error(String(error));
        },
    });

    const form = useAppForm({
        defaultValues: {
            name: '',
            email: '',
            password: '',
            confirmPassword: '',
            age: 3,
            gender: null as 'male' | 'female' | null,
            nationality: '',
            primaryLanguage: '',
            secondaryLanguage: '',
            functionalWordRange: null as
                | (typeof FUNCTIONAL_WORD_RANGES)[number]
                | null,
            sensoryTriggers: [] as
                | { category: string; trigger: string }[]
                | null,
            verbalAbility: null as (typeof VERBAL_ABILITIES)[number] | null,
        },
        validators: {
            onSubmit: createLearnerSchema,
        },
        onSubmit: async ({ value }) => {
            const categoriesRecord: Record<string, string> = {};
            value.sensoryTriggers?.forEach((item) => {
                if (item.category)
                    categoriesRecord[item.category] = item.trigger;
            });

            mutation.mutate({
                email: value.email,
                password: value.password,
                name: value.name,
                age: value.age,
                gender: value.gender!,
                nationality: value.nationality,
                primaryLanguage: value.primaryLanguage,
                secondaryLanguage: value.secondaryLanguage || null,
                functionalWordRange: value.functionalWordRange!,
                sensoryTriggers:
                    Object.keys(categoriesRecord).length > 0
                        ? categoriesRecord
                        : undefined,
                verbalAbility: value.verbalAbility,
            });
        },
    });

    return (
        <main className="flex flex-col gap-3 h-full">
            <div className="flex items-center justify-between">
                <h1 className="text-merino-500 text-4xl font-medium">
                    Create Learner Account
                </h1>
            </div>
            <Link href="/activity">
                <Button className="button-secondary w-fit flex items-center gap-2">
                    <ArrowLeftIcon />
                    Back
                </Button>
            </Link>
            <form
                name="create-learner-form"
                onSubmit={(e) => {
                    e.preventDefault();
                    form.handleSubmit();
                }}
                className="bg-merino-100 w-full px-4 py-3 flex flex-col gap-3 rounded-2xl border border-merino-300 motion-preset-blur-up-md"
            >
                <h1 className="text-everglade-600 text-sm font-medium tracking-wide uppercase">
                    New Learner
                </h1>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <form.AppField name="name">
                        {(field) => <field.AppInput label="Name" />}
                    </form.AppField>
                    <form.AppField name="email">
                        {(field) => (
                            <field.AppInput label="Email" type="email" />
                        )}
                    </form.AppField>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <form.AppField name="age">
                        {(field) => (
                            <field.AppInput label="Age" type="number" />
                        )}
                    </form.AppField>
                    <form.AppField name="gender">
                        {(field) => (
                            <field.AppSelect
                                label="Gender"
                                options={[
                                    { label: 'Male', value: 'male' },
                                    { label: 'Female', value: 'female' },
                                ]}
                            />
                        )}
                    </form.AppField>
                    <form.AppField name="nationality">
                        {(field) => <field.AppInput label="Nationality" />}
                    </form.AppField>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <form.AppField name="primaryLanguage">
                        {(field) => <field.AppInput label="Primary Language" />}
                    </form.AppField>
                    <form.AppField name="secondaryLanguage">
                        {(field) => (
                            <field.AppInput label="Secondary Language (Optional)" />
                        )}
                    </form.AppField>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <form.AppField name="verbalAbility">
                        {(field) => (
                            <field.AppSelect
                                label="Verbal Ability"
                                options={[
                                    {
                                        label: 'Non-Verbal',
                                        value: 'non-verbal',
                                    },
                                    {
                                        label: 'Minimal-Verbal',
                                        value: 'minimal-verbal',
                                    },
                                    { label: 'Verbal', value: 'verbal' },
                                    { label: 'Fluent', value: 'fluent' },
                                ]}
                            />
                        )}
                    </form.AppField>
                    <form.AppField name="functionalWordRange">
                        {(field) => (
                            <field.AppSelect
                                label="Functional Word Range"
                                options={[
                                    { label: '0 Words', value: '0' },
                                    { label: '1-20 Words', value: '1-20' },
                                    { label: '21-100 Words', value: '21-100' },
                                    { label: '100+ Words', value: '100+' },
                                ]}
                            />
                        )}
                    </form.AppField>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <form.AppField name="password">
                        {(field) => (
                            <field.AppInput label="Password" type="password" />
                        )}
                    </form.AppField>
                    <form.AppField name="confirmPassword">
                        {(field) => (
                            <field.AppInput
                                label="Confirm Password"
                                type="password"
                            />
                        )}
                    </form.AppField>
                </div>

                {/* Sensory Triggers Table Field */}
                <form.AppField name="sensoryTriggers">
                    {(field) => {
                        const categories = field.state.value || [];

                        const addRow = () => {
                            field.handleChange([
                                ...categories,
                                { category: '', trigger: '' },
                            ]);
                        };

                        const removeRow = (indexToRemove: number) => {
                            field.handleChange(
                                categories.filter(
                                    (_, index) => index !== indexToRemove,
                                ),
                            );
                        };

                        const updateRow = (
                            indexToUpdate: number,
                            key: 'trigger' | 'category',
                            value: string,
                        ) => {
                            const updated = categories.map((item, index) => {
                                if (index === indexToUpdate) {
                                    return { ...item, [key]: value };
                                }
                                return item;
                            });
                            field.handleChange(updated);
                        };

                        return (
                            <div className="flex flex-col gap-2 w-full mt-2">
                                <div className="flex items-center justify-between">
                                    <label className="uppercase tracking-wide font-medium text-sm text-everglade-700">
                                        Sensory Triggers
                                    </label>
                                    <Button
                                        type="button"
                                        onClick={addRow}
                                        className="text-xs button-secondary px-2 py-1 font-medium text-merino-800 flex items-center"
                                    >
                                        <PlusIcon size={14} />
                                        Add Trigger
                                    </Button>
                                </div>

                                {categories.length > 0 ? (
                                    <div className="border border-merino-300 rounded-xl overflow-hidden bg-pampas-50">
                                        <table className="w-full text-left border-collapse">
                                            <thead>
                                                <tr className="bg-merino-50 border-b border-merino-200 text-xs uppercase text-everglade-700 font-semibold">
                                                    <th className="p-3 w-1/2">
                                                        Category
                                                    </th>
                                                    <th className="p-3 w-1/2">
                                                        Trigger
                                                    </th>
                                                    <th className="p-3 w-12 text-center"></th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {categories.map(
                                                    (item, index) => (
                                                        <tr
                                                            key={index}
                                                            className="border-b last:border-0 border-merino-100"
                                                        >
                                                            <td className="p-2">
                                                                <input
                                                                    type="text"
                                                                    placeholder="e.g., Auditory"
                                                                    value={
                                                                        item.category
                                                                    }
                                                                    onChange={(
                                                                        e,
                                                                    ) =>
                                                                        updateRow(
                                                                            index,
                                                                            'category',
                                                                            e
                                                                                .target
                                                                                .value,
                                                                        )
                                                                    }
                                                                    className="input-alphanumeric-field w-full text-sm"
                                                                />
                                                            </td>
                                                            <td className="p-2">
                                                                <input
                                                                    type="text"
                                                                    placeholder="e.g., Loud Noises"
                                                                    value={
                                                                        item.trigger
                                                                    }
                                                                    onChange={(
                                                                        e,
                                                                    ) =>
                                                                        updateRow(
                                                                            index,
                                                                            'trigger',
                                                                            e
                                                                                .target
                                                                                .value,
                                                                        )
                                                                    }
                                                                    className="input-alphanumeric-field w-full text-sm"
                                                                />
                                                            </td>
                                                            <td className="p-2 text-center">
                                                                <Button
                                                                    type="button"
                                                                    onClick={() =>
                                                                        removeRow(
                                                                            index,
                                                                        )
                                                                    }
                                                                    className="text-red-500 hover:text-red-700 text-sm font-bold px-2"
                                                                >
                                                                    ✕
                                                                </Button>
                                                            </td>
                                                        </tr>
                                                    ),
                                                )}
                                            </tbody>
                                        </table>
                                    </div>
                                ) : (
                                    <p className="text-xs text-gray-500 italic px-1">
                                        No sensory triggers added yet.
                                    </p>
                                )}
                            </div>
                        );
                    }}
                </form.AppField>

                <form.AppForm>
                    <Button type="submit" className="button-primary mt-2">
                        Create
                    </Button>
                </form.AppForm>
            </form>
        </main>
    );
}
