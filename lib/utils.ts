export function formatDateTime(dateString: string): {
    date: string;
    time: string;
} {
    try {
        const date = new Date(
            dateString.endsWith('Z') ? dateString : dateString + 'Z',
        );
        if (isNaN(date.getTime())) {
            return { date: 'Invalid date', time: '' };
        }
        const datePart = new Intl.DateTimeFormat('en-US', {
            timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
            year: 'numeric',
            month: 'short',
            day: '2-digit',
        }).format(date);

        const timePart = new Intl.DateTimeFormat('en-US', {
            timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
            hour: '2-digit',
            minute: '2-digit',
            hour12: true,
        }).format(date);

        return { date: datePart, time: timePart };
    } catch {
        return { date: 'Invalid date', time: '' };
    }
}
