import { Input } from '@base-ui/react';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';

const meta: Meta = {
    title: 'Input',
    tags: ['autodocs'],
};
export default meta;
type Story = StoryObj;
export const Default: Story = {
    render: () => (
        <Input
            type="text"
            placeholder="Enter text..."
            className="input-alphanumeric-field"
        />
    ),
};
export const Disabled: Story = {
    render: () => (
        <Input
            type="text"
            placeholder="Disabled input"
            disabled
            className="input-alphanumeric-field"
        />
    ),
};
export const WithValue: Story = {
    render: () => (
        <Input
            type="text"
            defaultValue="Pre-filled value"
            className="input-alphanumeric-field"
        />
    ),
};
