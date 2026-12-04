import { XMLParser } from 'fast-xml-parser';
import { readFile, writeFile } from 'node:fs/promises';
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
 *
 * Substack sometimes blocks requests from GitHub's servers, so a copy of the feed is kept in
 * src/data/substack-feed.xml. If the live feed can't be reached, the build uses that copy.
 * Building locally (npm run dev / npm run build) refreshes the copy whenever the live feed loads.
 */
export function getPosts(): Promise<Post[]> {
  cache ??= load();
  return cache;
}

const SAVED_FEED = 'src/data/substack-feed.xml';

async function fetchLive(): Promise<string> {
  const feedUrl = process.env.SUBSTACK_FEED_URL || `${site.substack}/feed`;
  const res = await fetch(feedUrl, {
    signal: AbortSignal.timeout(15_000),
    headers: {
      'User-Agent':
        'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36',
      Accept: 'application/rss+xml, application/xml;q=0.9, text/xml;q=0.8, */*;q=0.5',
      'Accept-Language': 'en-GB,en;q=0.9',
    },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const xml = await res.text();
  if (!xml.includes('<rss')) throw new Error('response was not an RSS feed');
  return xml;
}

async function load(): Promise<Post[]> {
  let xml: string | undefined;
  try {
    xml = await fetchLive();
    if (!process.env.CI) await writeFile(SAVED_FEED, xml).catch(() => {});
  } catch (err) {
    console.warn(`[substack] Live feed unavailable (${(err as Error).message}), using the saved copy.`);
    xml = await readFile(SAVED_FEED, 'utf-8').catch(() => undefined);
    if (!xml) {
      console.warn('[substack] No saved copy found either, so the site will link to Substack instead.');
      return [];
    }
  }
  return parse(xml);
}

function parse(xml: string): Post[] {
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
}

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
