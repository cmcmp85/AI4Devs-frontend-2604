import type { FocusEvent } from 'react';

export const scrollIntoViewOnFocus = (event: FocusEvent<HTMLElement>) => {
    event.currentTarget.scrollIntoView({
        behavior: 'smooth',
        inline: 'nearest',
        block: 'nearest',
    });
};
