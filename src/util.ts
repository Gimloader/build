import * as z from 'zod';

export function formatTime(ms: number) {
    if(ms < 2000) return `${Math.ceil(ms)}ms`;
    else return `${(ms / 1000).toFixed(2)}s`;
}

export function handleError(err: unknown) {
    if(err instanceof z.ZodError) {
        console.error(z.formatError(err));
    } else if(err instanceof Error) {
        console.error(err.message);
    }
}

// Places the highest version at the top
export function compareSemver(a: string, b: string) {
    const aParts = a.split('.').map(Number);
    const bParts = b.split('.').map(Number);

    for(let i = 0; i < aParts.length; i++) {
        if(!bParts[i]) return -1;
        if(aParts[i] > bParts[i]) return -1;
        if(aParts[i] < bParts[i]) return 1;
    }

    if(bParts.length > aParts.length) return 1;
    return 0;
}