import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Button } from '@base-ui/react';

const meta: Meta = {
    title: 'Button',
    tags: ['autodocs'],
};
export default meta;
type Story = StoryObj;
export const Default: Story = {
    render: () => <Button className="button-primary">Click me</Button>,
};
export const Disabled: Story = {
    render: () => (
        <Button className="button-primary" disabled>
            Click me
        </Button>
    ),
};
export const Secondary: Story = {
    render: () => <Button className="button-secondary">Click me</Button>,
};
