import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';

export default async function UnprotectedLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const session = await auth.api.getSession({
        headers: await headers(),
    });
    if (session && session.user.role === 'learner') {
        redirect('/home');
    }

    if (session && session.user.role === 'therapist') {
        redirect('/activity');
    }
    return <>{children}</>;
}
