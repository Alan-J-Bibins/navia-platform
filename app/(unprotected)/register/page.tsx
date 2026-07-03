'use client';
import { register } from '@/lib/auth/actions';
import { UserRole } from '@/lib/auth/auth-roles';
import { useAppForm } from '@/lib/form';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'sonner';
import z from 'zod';

const USER_ROLES = ['therapist', 'learner'] as const;

const registerFormSchema = z
    .object({
        email: z.email('Invalid email address'),
        password: z.string().min(8, 'Password must be at least 8 characters'),
        confirmPassword: z.string(),
        name: z.string().min(1, 'Name is required'),
        type: z.enum(USER_ROLES),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: 'Passwords do not match',
        path: ['confirmPassword'],
    });

export default function Page() {
    const [userType, setUserType] = useState<UserRole>('learner');

    const router = useRouter();

    const mutation = useMutation({
        mutationFn: async ({
            email,
            password,
            name,
            type,
        }: {
            email: string;
            password: string;
            name: string;
            type: UserRole;
        }) => {
            await register({
                email: email,
                password: password,
                name: name,
                type: type,
            });
        },
        onSuccess: () => {
            toast.success('Registered successfully');
            router.push('/login');
        },
        onError: (error) => {
            toast.error(String(error));
        },
    });

    const form = useAppForm({
        defaultValues: {
            email: '',
            password: '',
            confirmPassword: '',
            name: '',
            type: 'learner' as UserRole,
        },
        validators: {
            onSubmit: registerFormSchema,
        },
        onSubmit: async ({ value }) => {
            mutation.mutate({
                email: value.email,
                password: value.password,
                name: value.name,
                type: value.type,
            });
        },
    });

    return (
        <main className="flex flex-col p-6 gap-3 justify-center items-center w-full h-full flex-1">
            <form
                name="register-form"
                onSubmit={(e) => {
                    e.preventDefault();
                    form.handleSubmit();
                }}
                className="bg-pampas-100 w-1/3 px-4 py-3 flex flex-col gap-3 rounded-2xl border border-pampas-300 motion-preset-blur-up-md"
            >
                <form.AppField name="name">
                    {(field) => (
                        <field.AppInput
                            label="Name"
                            type="text"
                            required
                            autoComplete="off"
                        />
                    )}
                </form.AppField>
                <form.AppField name="email">
                    {(field) => (
                        <field.AppInput
                            label="Email Address"
                            type="email"
                            required
                        />
                    )}
                </form.AppField>
                <form.AppField name="password">
                    {(field) => (
                        <field.AppInput
                            label="Password"
                            type="password"
                            required
                        />
                    )}
                </form.AppField>
                <form.AppField name="confirmPassword">
                    {(field) => (
                        <field.AppInput
                            label="Confirm Password"
                            type="password"
                            required
                        />
                    )}
                </form.AppField>
                <div>
                    <label>I am a ...</label>
                    <div className="flex items-center gap-3 border border-mineshaft-300 rounded-2xl relative">
                        <div
                            className={`
                        absolute top-1 bottom-1 w-[calc(50%-12px)] rounded-2xl bg-everglade-500/20
                        transition-transform duration-200 ease-out border border-everglade-600
                        ${userType === 'learner' ? 'translate-x-[calc(100%+20px)]' : 'translate-x-[calc(0%+4px)]'}
                        `}
                        />
                        <button
                            type="button"
                            className="uppercase w-full p-4"
                            onClick={() => {
                                setUserType('therapist');
                                form.setFieldValue('type', 'therapist');
                            }}
                        >
                            Therapist
                        </button>
                        <button
                            type="button"
                            className="uppercase w-full p-4"
                            onClick={() => {
                                setUserType('learner');
                                form.setFieldValue('type', 'learner');
                            }}
                        >
                            Learner
                        </button>
                    </div>
                </div>
                <form.AppForm>
                    <button
                        type="submit"
                        disabled={mutation.isPending}
                        className="button-primary"
                    >
                        {mutation.isPending ? 'Registering...' : 'Register'}
                    </button>
                </form.AppForm>
            </form>
        </main>
    );
}
