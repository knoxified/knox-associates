/**
 * PLACEHOLDER CONTENT: replace with the client's real lawyers, credentials and photos.
 * One entry here automatically becomes one page at /attorneys/<slug>/.
 * Never publish a title (SAN, FCIArb, etc.) or a case result the person cannot prove.
 */
export interface Attorney {
  id: string; // used as the URL slug
  name: string;
  title: string;
  honorific?: string;
  focus: string;
  education: string[];
  admissions: string[];
  callToBar: string;
  bio: string;
  landmarks: string[];
}

export const ATTORNEYS: Attorney[] = [];
// Add real entries here. Fake placeholder profiles/articles were removed so nothing unverifiable is published.

export const getAttorney = (slug: string) => ATTORNEYS.find((x) => x.id === slug);
