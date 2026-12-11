/**
 * Add the firm's real articles here (none yet).
 * One entry here automatically becomes one page at /insights/<slug>/ and an item in /feed.xml.
 */
export type InsightCategory = string;

export interface Insight {
  id: string; // used as the URL slug
  category: InsightCategory;
  title: string;
  author: string;
  date: string;
  readTime: string;
  abstract: string;
  citation: string;
  content: string;
}

export const INSIGHTS: Insight[] = [];
// Add real entries here. Fake placeholder profiles/articles were removed so nothing unverifiable is published.

export const getInsight = (slug: string) => INSIGHTS.find((x) => x.id === slug);
