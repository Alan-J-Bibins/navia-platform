'use client';

import { signIn } from '@/lib/auth/actions';
import { useAppForm } from '@/lib/form';
import { useMutation } from '@tanstack/react-query';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import z from 'zod';

const loginFormSchema = z.object({
    email: z.email(),
    password: z.string(),
});

export default function Page() {
    const router = useRouter();
    const mutation = useMutation({
        mutationFn: async ({
            email,
            password,
        }: {
            email: string;
            password: string;
        }) => {
            await signIn({ email, password });
        },
        onSuccess: () => {
            toast.success('Signed in successfully');
            router.push('/activity');
        },
        onError: (error) => {
            toast.error(String(error));
        },
    });

    const form = useAppForm({
        defaultValues: {
            email: '',
            password: '',
        },
        validators: {
            onSubmit: loginFormSchema,
        },
        onSubmit: async ({ value }) => {
            mutation.mutate({ email: value.email, password: value.password });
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
                className="bg-pampas-100 w-1/3 px-4 py-3 flex flex-col gap-3 rounded-2xl border border-pampas-300 motion-preset-blur-up-md"
            >
                <form.AppField name="email">
                    {(field) => (
                        <field.AppInput
                            label="Email Address"
                            type="email"
                            placeholder="Enter email address..."
                            required
                        />
                    )}
                </form.AppField>
                <form.AppField name="password">
                    {(field) => (
                        <field.AppInput
                            label="Password"
                            type="password"
                            placeholder="Enter password..."
                            required
                        />
                    )}
                </form.AppField>
                <form.AppForm>
                    <button
                        type="submit"
                        disabled={mutation.isPending}
                        className="button-primary"
                    >
                        {mutation.isPending ? 'Signing In...' : 'Sign In'}
                    </button>
                </form.AppForm>
                <span className="text-athensgray-600 text-center">
                    Don&apos;t have an account?&nbsp;
                    <Link
                        href="/register"
                        className="font-bold hover:underline"
                    >
                        Create account
                    </Link>
                </span>
            </form>
        </main>
    );
}
