'use client';
import Checkbox from '@/components/common/Checkbox';

export default function page() {
    return (
        <div className="p-4">
            <Checkbox />
            <Checkbox defaultChecked />
        </div>
    );
}
