import AlertDialog from '@/components/common/AlertDialog';
import { Button } from '@base-ui/react';
import { CheckCircleIcon, PencilIcon, TrashIcon } from '@phosphor-icons/react';

export default function SocialStoryActions({
    onDiscard,
    onContinueEdit,
    onSaveStory,
}: {
    onDiscard: () => Promise<void>;
    onContinueEdit: () => void;
    onSaveStory: () => Promise<void>;
}) {
    return (
        <div className="p-3 bg-merino-100 border border-merino-300 rounded-2xl flex flex-col gap-3">
            <h4 className="title">Social Story Actions</h4>
            <div className="flex justify-between gap-2">
                <AlertDialog
                    trigger={
                        <Button
                            type="submit"
                            onClick={onDiscard}
                            className="button-destructive flex items-center gap-1 text-sm"
                        >
                            <TrashIcon size={16} />
                            Delete Story
                        </Button>
                    }
                    title='Delete Story'
                    onConfirm={onDiscard}
                    confirmText='Delete'
                >
                <div className='min-w-lg'>
                    You can&apos;t undo this action.
                </div>
                </AlertDialog>
                <Button
                    onClick={onContinueEdit}
                    className="button-secondary flex items-center gap-1 text-sm"
                >
                    <PencilIcon size={16} />
                    Continue Editing
                </Button>
            </div>
            <Button
                type="submit"
                onClick={onSaveStory}
                className="button-primary flex items-center gap-1 justify-center"
            >
                <CheckCircleIcon size={18} />
                Save Story
            </Button>
        </div>
    );
}
