import { auth } from '@/lib/auth';
import { signOut } from '@/lib/auth/actions';
import { Button } from '@base-ui/react';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';

export default async function LearnerLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const session = await auth.api.getSession({
        headers: await headers(),
    });
    if (!session) {
        redirect('/login');
    }

    const userType = session.user.role;

    if (userType === 'therapist') return <div className='flex flex-col w-full min-h-screen'>
        <div className='flex-1 w-full h-full'>
            {children}
        </div>
        <form action={signOut}>
            <Button type="submit">Log out</Button>
        </form>
    </div>;
    else redirect('/home');
}
