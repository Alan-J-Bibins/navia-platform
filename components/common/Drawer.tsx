import { Drawer } from '@base-ui/react/drawer';

export default function NavigationDrawer() {
    return (
        <Drawer.Root>
            <Drawer.Trigger className="button-primary">
                Open bottom drawer
            </Drawer.Trigger>
            <Drawer.Portal>
                <Drawer.Backdrop className="fixed inset-0 min-h-[100dvh] bg-black opacity-20 transition-opacity duration-[450ms] ease-[cubic-bezier(0.32,0.72,0,1)] dark:opacity-70 data-[starting-style]:opacity-0 data-[ending-style]:opacity-0 data-[swiping]:duration-0" />
                <Drawer.Viewport className="fixed inset-0 flex items-end justify-center">
                    <Drawer.Popup className="w-full max-h-[calc(80vh+3rem)] -mb-12 p-4 px-6 border-t border-black bg-white text-black 
                    outline-none shadow-[0.25rem_0.25rem_0_rgb(0_0_0/12%)] overflow-y-auto overscroll-contain transition-transform
                    duration-450 will-change-transform ease-out-quart
                    data-starting-style:translate-y-[calc(100%-3rem+2px)] data-ending-style:translate-y-[calc(100%-3rem+2px)]">
                        <div className="w-12 h-1 mx-auto mb-4 bg-gray-300 dark:bg-gray-700" />
                        <Drawer.Content className="w-full max-w-3xl mx-auto">
                            <Drawer.Title className="mt-0 mb-1 text-base font-bold text-center">
                                Notifications
                            </Drawer.Title>
                            <Drawer.Description className="mb-6 text-sm text-gray-600 text-center dark:text-gray-400">
                                You are all caught up. Good job!
                            </Drawer.Description>
                            <div className="flex justify-center gap-3">
                                <Drawer.Close className="flex items-center justify-center gap-2 h-8 px-3 border border-black bg-white text-sm text-black select-none hover:bg-gray-100 active:bg-gray-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-black focus-visible:-outline-offset-1 dark:border-white dark:bg-black dark:text-white dark:hover:bg-gray-800 dark:active:bg-gray-700">
                                    Close
                                </Drawer.Close>
                            </div>
                        </Drawer.Content>
                    </Drawer.Popup>
                </Drawer.Viewport>
            </Drawer.Portal>
        </Drawer.Root>
    );
}
