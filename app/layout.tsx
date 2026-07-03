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
                <div className="flex-1 flex flex-col root gap-6 overflow-hidden">
                    <Providers>
                        <div className="flex items-center justify-between py-6">
                            <h1 className="uppercase text-everglade-600 font-medium text-2xl tracking-wider">
                                Social Story Demo
                            </h1>
                            <h2 className="text-everglade-600 text-5xl font-bold">
                                NAVIA
                            </h2>
                        </div>
                        {children}
                    </Providers>
                </div>
                <Toaster />
            </body>
        </html>
    );
}
