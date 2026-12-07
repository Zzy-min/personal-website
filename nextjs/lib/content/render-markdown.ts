import { Marked, Renderer } from 'marked';
import { codeToHtml } from 'shiki';
import { onsiteMarkdownPosts } from '@/lib/content/generated-onsite-posts';

export interface TocItem {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface RenderedMarkdownArticle {
  html: string;
  toc: TocItem[];
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export async function renderMarkdownArticle(slug: string): Promise<RenderedMarkdownArticle> {
  const post = onsiteMarkdownPosts.find((item) => item.slug === slug);
  if (!post || !post.content) {
    return { html: '', toc: [] };
  }

  const toc: TocItem[] = [];
  const codePlaceholders = new Map<string, string>();
  let codeCounter = 0;
  let headingCounter = 0;

  const fencedRegex = /```([a-zA-Z0-9_-]*)\r?\n([\s\S]*?)```/g;
  const matches = [...post.content.matchAll(fencedRegex)];
  let transformed = post.content;

  for (const match of matches) {
    const fullMatch = match[0];
    const lang = (match[1] || 'text').toLowerCase();
    const code = match[2].replace(/\r?\n$/, '');
    const token = `<!--SHIKI_BLOCK_${codeCounter++}-->`;
    let renderedBlock = '';
    try {
      renderedBlock = await codeToHtml(code, {
        lang: lang || 'text',
        themes: { light: 'github-light', dark: 'github-dark' },
        defaultColor: false,
      });
    } catch {
      renderedBlock = `<pre class="shiki"><code>${escapeHtml(code)}</code></pre>`;
    }
    codePlaceholders.set(
      token,
      `<div class="code-block-wrap" data-lang="${escapeHtml(lang || 'text')}">${renderedBlock}</div>`,
    );
    transformed = transformed.replace(fullMatch, `\n${token}\n`);
  }

  const renderer = new Renderer();
  renderer.heading = function ({ tokens, depth }) {
    const text = this.parser.parseInline(tokens);
    const plain = text.replace(/<[^>]+>/g, '').trim();
    if (depth === 2 || depth === 3) {
      headingCounter += 1;
      const id = `sec-${headingCounter}`;
      toc.push({ id, text: plain, level: depth });
      return `<h${depth} id="${id}">${text}</h${depth}>\n`;
    }
    return `<h${depth}>${text}</h${depth}>\n`;
  };

  const markedInstance = new Marked({ gfm: true, breaks: false, renderer });
  let html = await markedInstance.parse(transformed);

  for (const [token, blockHtml] of codePlaceholders.entries()) {
    html = html.replace(token, blockHtml);
  }

  return { html, toc };
}
