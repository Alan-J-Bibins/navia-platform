'use client';
import { register } from '@/lib/auth/actions';
import { useAppForm } from '@/lib/form';
import { useState } from 'react';
import { toast } from 'sonner';
import { userTypeEnum } from '@/lib/db/schema/auth-schema';

export default function Page() {
    const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
    const [userType, setUserType] =
        useState<(typeof userTypeEnum.enumValues)[number]>('learner');

    const form = useAppForm({
        defaultValues: {
            email: '',
            password: '',
            name: '',
            type: 'learner' as (typeof userTypeEnum.enumValues)[number],
        },
        onSubmit: async ({ value }) => {
            setIsSubmitting(true);
            try {
                await register({
                    email: value.email,
                    password: value.password,
                    name: value.name,
                    type: value.type,
                });
            } catch (error) {
                toast.error(String(error));
            } finally {
                setIsSubmitting(false);
            }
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
                className="bg-pampas-100 w-1/2 px-4 py-3 flex flex-col gap-3 rounded-2xl border border-pampas-300 motion-preset-blur-up-md"
            >
                <form.AppField name="name">
                    {(field) => (
                        <field.TextField
                            label="Name"
                            type="text"
                            required
                            autoComplete="off"
                        />
                    )}
                </form.AppField>
                <form.AppField name="email">
                    {(field) => (
                        <field.TextField
                            label="Email Address"
                            type="email"
                            required
                        />
                    )}
                </form.AppField>
                <form.AppField name="password">
                    {(field) => (
                        <field.TextField
                            label="Password"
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
                        disabled={isSubmitting}
                        className="button-primary"
                    >
                        {isSubmitting ? 'Registering...' : 'Register'}
                    </button>
                </form.AppForm>
            </form>
        </main>
    );
}
