/** Normalize Latin/Korean input, ignoring case and punctuation within a keyword. */
export function normalizeSearch(value: string): string {
  return value.normalize('NFKC').toLocaleLowerCase('en').replace(/[^\p{L}\p{N}]/gu, '');
}

export function searchTerms(query: string): string[] {
  return query.trim().split(/[\s,]+/u).map(normalizeSearch).filter(Boolean);
}

export function matchesProject(index: string, query: string, category: string, selected: string): boolean {
  return (!selected || category === selected) && searchTerms(query).every(term => index.includes(term));
}
