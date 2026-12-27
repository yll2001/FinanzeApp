export function initials(name: string): string {
  const letters = name.split(' ').filter(Boolean).map((w) => w[0]).join('');
  return letters.slice(0, 2).toUpperCase() || '?';
}

export const firstName = (name: string) => name.split(' ')[0] ?? '';
