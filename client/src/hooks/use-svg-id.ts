import { useId } from 'react';

/** Id unike për gradientet SVG: në web disa ekrane qëndrojnë njëkohësisht në të njëjtën faqe. */
export const useSvgId = (name: string) => `${name}${useId().replace(/\W/g, '')}`;
