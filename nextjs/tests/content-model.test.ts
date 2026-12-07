import { describe, expect, it } from 'vitest';
import { siteData } from '@/lib/data';

describe('portfolio content model', () => {
  const featured = siteData.projects.filter((project) => project.featured);

  it('derives public counts from content arrays', () => {
    expect(siteData.metrics.find((metric) => metric.key === 'posts')?.value).toBe(String(siteData.posts.length));
    expect(siteData.metrics.find((metric) => metric.label === '我的项目')?.value).toBe(String(featured.length));
  });

  it('uses unique slugs and valid evidence links for representative projects', () => {
    const slugs = featured.map((project) => project.slug);
    expect(new Set(slugs).size).toBe(featured.length);
    expect(slugs).not.toContain('qingqing');
    for (const project of featured) {
      expect(project.slug).toMatch(/^[a-z0-9-]+$/);
      expect(project.verification?.length).toBeGreaterThanOrEqual(2);
      expect(project.contributions?.length).toBeGreaterThanOrEqual(2);
      expect(project.aiContribution?.owned.length).toBeGreaterThanOrEqual(1);
      expect(project.challenges?.length).toBeGreaterThanOrEqual(1);
      expect(project.summary).not.toContain('`');
      expect(project.problem).not.toContain('`');
      expect(project.outcome).not.toContain('`');
      if (project.architecture) expect(project.architecture.alt.trim()).not.toBe('');
      if (['xiangqi-arena', 'qling'].includes(project.slug!)) {
        expect(project.challenges?.length).toBeGreaterThanOrEqual(1);
        expect(project.screenshots?.length).toBeGreaterThanOrEqual(1);
      }
      if (['voling', 'codex-router'].includes(project.slug!)) {
        expect(project.challenges?.length).toBeGreaterThanOrEqual(1);
        expect(project.architecture?.image).toMatch(/^\/projects\//);
      }
      for (const screenshot of project.screenshots ?? []) {
        expect(screenshot.src).toMatch(/^\/projects\//);
        expect(screenshot.alt.length).toBeGreaterThan(8);
      }
      for (const evidence of project.verification ?? []) {
        expect(evidence.label.trim()).not.toBe('');
        expect(() => new URL(evidence.url)).not.toThrow();
      }
    }
  });

  it('stays synchronized with 2026-12 GitHub repositories and the current resume asset', () => {
    expect(siteData.site.resume).toBe('/resume.pdf');
    expect(siteData.site.blog).not.toContain('?spm=');

    const voling = siteData.projects.find((project) => project.slug === 'voling');
    expect(voling?.stack).toContain('微信原生小程序');
    expect(voling?.summary).not.toContain('Taro');

    const insight = siteData.projects.find((project) => project.slug === 'qling-crossborder-insight');
    expect(insight?.stack).not.toContain('FastAPI');
    expect(insight?.stack).toContain('Node.js');

    const codexRouter = siteData.projects.find((project) => project.slug === 'codex-router');
    expect(codexRouter?.summary).toContain('#178');
    expect(codexRouter?.summary).toContain('#376');
  });

  it('indexes authentic CSDN articles without AI-rewritten onsite slugs', () => {
    expect(siteData.posts.length).toBeGreaterThanOrEqual(45);
    expect(siteData.posts.every((post) => !post.slug && post.sourceUrl.startsWith('https://blog.csdn.net/'))).toBe(true);
    expect(new Set(siteData.posts.map((post) => post.sourceUrl)).size).toBe(siteData.posts.length);
  });
});
