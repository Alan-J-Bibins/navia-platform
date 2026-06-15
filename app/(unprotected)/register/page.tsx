"use client"
import { register } from '@/lib/auth/actions';
import { useAppForm } from '@/lib/form';
import { useState } from 'react';
import { toast } from 'sonner';
export default function Page() {

    const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

    const form = useAppForm({
        defaultValues: {
            email: '',
            password: '',
            name: '',
            type: "learner",
        },
        onSubmit: async ({ value }) => {
            setIsSubmitting(true);
            try {
                await register({
                    email: value.email,
                    password: value.password,
                    name: value.name,
                    type: value.type as "learner" | "therapist"
                });
            } catch (error) {
                toast.error(String(error));
            } finally {
                setIsSubmitting(false);
            }
        },
    })

    return (
        <main className="flex flex-col p-6 gap-3">
            <h1> Sign Up for NAVIA </h1>
            <form
                name='register-form'
                onSubmit={(e) => {
                    e.preventDefault();
                    form.handleSubmit();
                }}
                className='bg-pampas-100 px-4 py-3 flex flex-col gap-3 rounded-2xl border border-pampas-300'
            >
                <form.AppField name="name">
                    {(field) => <field.TextField label="Name" type='text' required />}
                </form.AppField>
                <form.AppField name="email">
                    {(field) => <field.TextField label="Email Address" type='email' required />}
                </form.AppField>
                <form.AppField name="password">
                    {(field) => <field.TextField label="Password" type='password' required />}
                </form.AppField>
                <form.AppForm>
                    <button type='submit' disabled={isSubmitting} className="button-primary">{isSubmitting ? "Registering..." : "Register"}</button>
                </form.AppForm>
            </form>
        </main>
    )
}



