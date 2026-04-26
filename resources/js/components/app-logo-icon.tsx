import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export default function AppLogoIcon({
    className,
    ...props
}: HTMLAttributes<HTMLDivElement>) {
    return (
        <div
            className={cn(
                'flex aspect-square size-8 items-center justify-center rounded-lg bg-black font-mono text-xl font-bold text-white dark:bg-white dark:text-black',
                className,
            )}
            {...props}
        >
            S
        </div>
    );
}
