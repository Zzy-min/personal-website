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
      '/now/',
    ]) {
      expect(urls).toContain(`https://qling.it.com${route}`);
    }
    expect(urls).toContain('https://qling.it.com/blog/qling-v2-hardening-and-eval/');
    expect(urls).toContain('https://qling.it.com/blog/network-basics-ip-port-socket/');
    expect(urls).not.toContain('https://qling.it.com/projects/qingqing/');
  });

  it('keeps nextjs root free of tracked acceptance screenshots and release archives', () => {
    const rootNames = fs.readdirSync(path.resolve(process.cwd()));
    expect(rootNames.some((name) => name.startsWith('acceptance-') && name.endsWith('.png'))).toBe(false);
    expect(rootNames).not.toContain('release-latest.tar.gz');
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
  it('keeps only the current resume and required static assets', () => {
    const names = fs.readdirSync(publicDir);
    expect(names).toContain('resume.pdf');
    expect(names).toContain('resume-preview.jpg');
    expect(names).toContain('og-card.png');
    expect(names).toContain('favicon.ico');
    expect(names).toContain('apple-touch-icon.png');
    expect(names).toContain('llms.txt');
    expect(names.some((name) => name.includes('20260725-v3'))).toBe(false);
    expect(names.some((name) => name.includes('MagicCV'))).toBe(false);
    expect(names.filter((name) => name.endsWith('.pdf'))).toEqual([
      'resume.pdf',
    ]);
  });
});
