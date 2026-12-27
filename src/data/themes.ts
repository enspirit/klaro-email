/** What the questions are about, in the order of the page. */
export const themes = ['mail', 'ai', 'data', 'help'] as const;
export type Theme = (typeof themes)[number];
