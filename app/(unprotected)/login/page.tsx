'use client';
import { signIn } from '@/lib/auth/actions';
import { useAppForm } from '@/lib/form';
import { useState } from 'react';
import { toast } from 'sonner';
export default function Page() {
    const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

    const form = useAppForm({
        defaultValues: {
            email: '',
            password: '',
        },
        onSubmit: async ({ value }) => {
            setIsSubmitting(true);
            try {
                await signIn({ email: value.email, password: value.password });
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
                name="login-form"
                onSubmit={(e) => {
                    e.preventDefault();
                    form.handleSubmit();
                }}
                className="bg-pampas-100 w-1/2 px-4 py-3 flex flex-col gap-3 rounded-2xl border border-pampas-300 motion-preset-blur-up-md"
            >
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
                <form.AppForm>
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="button-primary"
                    >
                        {isSubmitting ? 'Signing In...' : 'Sign In'}
                    </button>
                </form.AppForm>
            </form>
        </main>
    );
}
