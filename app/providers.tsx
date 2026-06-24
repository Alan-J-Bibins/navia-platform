'use client';

import { Drawer } from '@base-ui/react/drawer';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState } from 'react';

export default function Providers({ children }: { children: React.ReactNode }) {
    const [queryClient] = useState(
        () =>
            new QueryClient({
                defaultOptions: {
                    queries: {
                        staleTime: 60 * 1000,
                    },
                },
            }),
    );

    return (
        <QueryClientProvider client={queryClient}>
            <Drawer.Provider>
                <div className="relative w-full min-h-screen overflow-hidden bg-black select-none">
                    <Drawer.IndentBackground className="absolute inset-0 bg-everglade-500" />
                    <Drawer.Indent 
                        className="relative min-h-screen w-full bg-pampas-50 transition-all px-6
                        duration-450 ease-[cubic-bezier(0.32,0.72,0,1)] origin-top will-change-transform 
                        data-active:scale-[calc(0.98+(0.02*var(--drawer-swipe-progress)))] 
                        data-active:translate-y-[calc(0.5rem*(1-var(--drawer-swipe-progress)))] 
                        data-active:rounded-t-[calc(1rem*(1-var(--drawer-swipe-progress)))]"
                    >
                        {children}
                    </Drawer.Indent>
                    
                </div>
            </Drawer.Provider>
        </QueryClientProvider>
    );
}
