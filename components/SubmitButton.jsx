'use client';

import { useFormStatus } from 'react-dom';

export function SubmitButton() {
    const { pending } = useFormStatus();

    return (
        <button
            type="submit"
            disabled={pending}
            className="mt-4 py-2 px-4 disabled:bg-[#556d60] bg-green-500 hover:bg-green-600 rounded-md font-semibold transition-colors" >
            {pending ? 'Adding...' : 'Add product'}
        </button>
    );
}