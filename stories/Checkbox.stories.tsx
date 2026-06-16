import Checkbox from '@/components/common/Checkbox';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';

const meta: Meta = {
    title: 'Checkbox',
    tags: ['autodocs'],
};
export default meta;

type Story = StoryObj;

export const Default: Story = {
    render: () => (
        <label className="flex items-center gap-1 cursor-pointer select-none">
            <Checkbox />
            <span>Default</span>
        </label>
    ),
};

export const Checked: Story = {
    render: () => (
        <label className="flex items-center gap-1 cursor-pointer select-none">
            <Checkbox defaultChecked />
            <span>Checked</span>
        </label>
    ),
};
