import type { Metadata } from 'next';
import { Manrope } from 'next/font/google';
import './globals.css';
import { Toaster } from 'sonner';
import Providers from './providers';

const manrope = Manrope({
    subsets: ['latin'],
});

export const metadata: Metadata = {
    title: 'Navia',
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className={`${manrope.className} h-full antialiased`}>
            <body className="min-h-full flex flex-col">
                <div className="flex-1 flex flex-col root">
                    <Providers>{children}</Providers>
                </div>
                <Toaster />
            </body>
        </html>
    );
}
