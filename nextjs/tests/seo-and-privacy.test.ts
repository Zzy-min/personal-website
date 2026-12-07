import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import manifest from '@/app/manifest';
import robots from '@/app/robots';
import sitemap from '@/app/sitemap';

const publicDir = path.resolve(process.cwd(), 'public');

describe('SEO endpoints', () => {
  it('advertises the production sitemap', () => {
    expect(robots().sitemap).toBe('https://qling.it.com/sitemap.xml');
  });

  it('includes every primary route and representative project and excludes qingqing', () => {
    const urls = sitemap().map((entry) => entry.url);
    for (const route of [
      '/',
      '/about/',
      '/projects/',
      '/projects/voling/',
      '/projects/qling/',
      '/projects/codex-router/',
      '/projects/xiangqi-arena/',
      '/projects/qling-crossborder-insight/',
      '/projects/studyloop/',
      '/blog/',
      '/timeline/',
      '/resume/',
    ]) {
      expect(urls).toContain(`https://qling.it.com${route}`);
    }
    expect(urls).not.toContain('https://qling.it.com/projects/qingqing/');
  });

  it('provides an installable site manifest', () => {
    expect(manifest()).toMatchObject({
      start_url: '/',
      display: 'standalone',
      lang: 'zh-CN',
    });
  });
});

describe('public resume assets', () => {
  it('keeps only the current resume and preview', () => {
    const names = fs.readdirSync(publicDir);
    expect(names).toContain('张子阳-AI-Agent开发实习生-20261207.pdf');
    expect(names).toContain('张子阳-AI-Agent开发实习生-20261207-preview.jpg');
    expect(names.some((name) => name.includes('20260725-v3'))).toBe(false);
    expect(names.some((name) => name.includes('MagicCV'))).toBe(false);
    expect(names.filter((name) => name.endsWith('.pdf'))).toEqual([
      '张子阳-AI-Agent开发实习生-20261207.pdf',
    ]);
  });
});
