/** Stable fragment targets shared by content cards and hero interest links. */
export function contentId(kind: 'project' | 'experience', title: string) {
  return `${kind}-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`;
}
