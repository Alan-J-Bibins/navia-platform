import type { Meta, StoryObj } from '@storybook/nextjs-vite';

const meta: Meta = {
    title: 'Button',
    tags: ['autodocs'],
};
export default meta;
type Story = StoryObj;
export const Default: Story = {
    render: () => (
        <button
            type="button"
            className="button-primary"
        >Click me</button>
    ),
};
export const Disabled: Story = {
    render: () => (
        <button
            type="button"
            className="button-primary"
            disabled
        >Click me</button>
    ),
};
export const Secondary: Story = {
    render: () => (
        <button
            type="button"
            className="button-secondary"
        >Click me</button>
    ),
};
