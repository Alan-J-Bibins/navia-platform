'use client';
import { signOut } from '@/lib/auth/actions';
import { Button } from '@base-ui/react';
import { Drawer } from '@base-ui/react/drawer';
import {
    BackpackIcon,
    CompassIcon,
    NewspaperClippingIcon,
    XIcon,
} from '@phosphor-icons/react';
import Link from 'next/link';

export default function NavigationDrawer() {
    return (
        <Drawer.Root>
            <Drawer.Trigger
                className="fixed bottom-6 right-6 p-2 rounded-2xl w-fit cursor-pointer group  transition-colors 
            shadow-lg bg-merino-50 border border-merino-300 text-merino-600
            hover:text-everglade-700 hover:border-everglade-700"
            >
                <CompassIcon size={32} />
            </Drawer.Trigger>

            <Drawer.Portal>
                {/* Backdrop Overlay */}
                <Drawer.Backdrop
                    className="fixed inset-0 z-40 bg-black/10 backdrop-blur-xs transition-opacity
          duration-450 ease-[cubic-bezier(0.32,0.72,0,1)] data-starting-style:opacity-0 data-ending-style:opacity-0 data-swiping:duration-0"
                />

                <Drawer.Viewport className="fixed inset-0 z-50 flex items-end justify-center">
                    <Drawer.Popup
                        className="w-1/2 max-h-[80vh] p-6 pt-4 border-x border-t rounded-t-2xl
            border-merino-300 bg-pampas-50 outline-none shadow-2xl
            transition-transform duration-450 ease-[cubic-bezier(0.32,0.72,0,1)] will-change-transform 
            data-starting-style:translate-y-full data-ending-style:translate-y-full data-swiping:duration-0"
                        style={
                            {
                                transform:
                                    'translateY(var(--drawer-swipe-movement-y))',
                            } as React.CSSProperties
                        }
                    >
                        <div className="w-12 h-1 mx-auto mt-5 bg-merino-300 rounded-full" />
                        <Drawer.Content className="w-full max-w-2xl mx-auto">
                            <div className="flex items-center justify-between mb-4">
                                <Drawer.Title className="text-sm font-medium uppercase tracking-wide text-everglade-600">
                                    Navigation
                                </Drawer.Title>
                                <Drawer.Close className="text-gin-600 hover:text-gin-900 transition-colors cursor-pointer">
                                    <XIcon size={20} />
                                </Drawer.Close>
                            </div>

                            <Drawer.Description className="sr-only">
                                Main navigation links
                            </Drawer.Description>

                            <div className="w-full h-full py-6 grid grid-cols-2 gap-3">
                                <Drawer.Close>
                                    <Link
                                        href="/activity"
                                        className="bg-merino-100 p-3 border border-merino-300 transition-all rounded-2xl flex gap-3 w-full h-full"
                                    >
                                        <div className="flex flex-col justify-start items-start text-left">
                                            <span className="text-everglade-700 uppercase font-medium tracking-wide">
                                                {' '}
                                                Activity{' '}
                                            </span>
                                            <span className="text-merino-700">
                                                Create and View Social Stories
                                            </span>
                                        </div>
                                        <NewspaperClippingIcon
                                            size={64}
                                            className="text-everglade-600"
                                        />
                                    </Link>
                                </Drawer.Close>
                                <Drawer.Close>
                                    <Link
                                        href="/learners"
                                        className="bg-merino-100 p-3 border border-merino-300 transition-all rounded-2xl flex gap-3 w-full h-full"
                                    >
                                        <div className="flex justify-start flex-col items-start text-left">
                                            <span className="text-everglade-700 uppercase font-medium tracking-wide">
                                                {' '}
                                                Learners{' '}
                                            </span>
                                            <span className="text-merino-700">
                                                View and Configure Learner
                                                accounts
                                            </span>
                                        </div>
                                        <BackpackIcon
                                            size={64}
                                            className="text-everglade-600"
                                        />
                                    </Link>
                                </Drawer.Close>
                                <form action={signOut} className="col-span-2">
                                    <Button
                                        type="submit"
                                        className="button-primary w-full "
                                    >
                                        Log out
                                    </Button>
                                </form>
                            </div>
                        </Drawer.Content>
                    </Drawer.Popup>
                </Drawer.Viewport>
            </Drawer.Portal>
        </Drawer.Root>
    );
}
