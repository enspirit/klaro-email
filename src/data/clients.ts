/** The mail clients the how-tos are written for. Their names and slugs are the same in every language. */
export const clientKeys = ['gmail', 'outlook', 'thunderbird', 'appleMail'] as const;
export type ClientKey = (typeof clientKeys)[number];

export const clients: Record<ClientKey, { name: string; slug: string }> = {
  gmail: { name: 'Gmail', slug: 'gmail' },
  outlook: { name: 'Outlook', slug: 'outlook' },
  thunderbird: { name: 'Thunderbird', slug: 'thunderbird' },
  appleMail: { name: 'Apple Mail', slug: 'apple-mail' },
};
