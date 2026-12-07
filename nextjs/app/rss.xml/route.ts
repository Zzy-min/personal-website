import { onsitePosts } from '@/lib/content/posts';
import { siteData } from '@/lib/data';
import { SITE_URL } from '@/lib/metadata';
import { sortByDateDesc } from '@/lib/utils';

export const dynamic = 'force-static';

function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

export async function GET() {
  const posts = sortByDateDesc(onsitePosts, 'publishedAt');
  const items = posts
    .map((post) => {
      const link = `${SITE_URL}/blog/${post.slug}/`;
      const pubDate = new Date(`${post.publishedAt}T00:00:00+08:00`).toUTCString();
      const categories = post.tags.map((tag) => `<category>${escapeXml(tag)}</category>`).join('');
      return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <pubDate>${pubDate}</pubDate>
      <description>${escapeXml(post.summary)}</description>
      ${categories}
    </item>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(siteData.profile.name)}的技术博客 | qling.it.com</title>
    <link>${SITE_URL}/blog/</link>
    <description>${escapeXml(siteData.profile.positioning)}</description>
    <language>zh-CN</language>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
    },
  });
}
