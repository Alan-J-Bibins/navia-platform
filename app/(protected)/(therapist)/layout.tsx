import NavigationDrawer from '@/components/common/Drawer';
import { auth } from '@/lib/auth';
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

    if (userType === 'therapist') return (
        <div className='flex flex-col w-full'>
            <NavigationDrawer />
            <div className='flex-1 w-full h-full'>
                {children}
            </div>
        </div>
    );
    else redirect('/home');
}
