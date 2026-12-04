import { XMLParser } from 'fast-xml-parser';
import { site } from '../site';

export interface Post {
  slug: string;
  title: string;
  url: string;
  date: Date;
  subtitle: string;
  // The opening paragraphs, shown on the article's page before the link to Substack.
  intro: string[];
  image?: string;
}

const decode = (s: string) =>
  s
    .replace(/<[^>]*>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&rsquo;|&lsquo;/g, "'")
    .replace(/&ldquo;|&rdquo;/g, '"')
    .replace(/&mdash;/g, '—')
    .replace(/&ndash;/g, '–')
    .replace(/&hellip;/g, '…')
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();

const slugFrom = (url: string, title: string) => {
  const m = url.match(/\/p\/([^/?#]+)/);
  if (m) return m[1];
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
};

const introFrom = (html: string, count = 3) => {
  const paras = [...html.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/g)].map((m) => decode(m[1])).filter((t) => t.length > 40);
  return paras.slice(0, count);
};

let cache: Promise<Post[]> | undefined;

/**
 * Reads the Substack RSS feed when the site is built.
 * On GitHub (CI) a failed fetch stops the build, so the live site keeps its last good version.
 * Locally it returns an empty list and the site shows a link to Substack instead.
 */
export function getPosts(): Promise<Post[]> {
  cache ??= load();
  return cache;
}

async function load(): Promise<Post[]> {
  try {
    const feedUrl = process.env.SUBSTACK_FEED_URL || `${site.substack}/feed`;
    const res = await fetch(feedUrl, {
      signal: AbortSignal.timeout(15_000),
      headers: { 'User-Agent': 'base60.tech site build' },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const xml = await res.text();
    const parser = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: '' });
    const data = parser.parse(xml);
    const items = data?.rss?.channel?.item ?? [];
    const list = Array.isArray(items) ? items : [items];
    return list
      .map((item: any): Post => {
        const title = decode(String(item.title ?? ''));
        const url = String(item.link ?? site.substack);
        return {
          slug: slugFrom(url, title),
          title,
          url,
          date: new Date(item.pubDate),
          subtitle: decode(String(item.description ?? '')),
          intro: introFrom(String(item['content:encoded'] ?? '')),
          image: item.enclosure?.url,
        };
      })
      .filter((p) => p.title && p.slug)
      .sort((a, b) => b.date.getTime() - a.date.getTime());
  } catch (err) {
    const msg = `[substack] Could not load feed: ${(err as Error).message}`;
    if (process.env.CI) throw new Error(`${msg}. Stopping the build so the live site keeps its articles.`);
    console.warn(msg);
    return [];
  }
}

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
