import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { expect, test } from 'vitest';

import { siteData } from './data.ts';

const currentDir = dirname(fileURLToPath(import.meta.url));

test('featured project copy reflects the current priority ordering and XiangqiArena case', () => {
  const featured = siteData.projects
    .filter((project) => project.featured)
    .sort((left, right) => (left.featuredOrder ?? 99) - (right.featuredOrder ?? 99));

  expect(featured[0].title).toBe('Voling 日记');
  expect(featured[0].githubUrl).toBe('https://github.com/Zzy-min/voonie');

  const xiangqi = featured.find((project) => project.slug === 'xiangqi-arena');
  expect(xiangqi).toBeDefined();
  expect(xiangqi.title).toMatch(/XiangqiArena|三棋/);
  expect(xiangqi.summary).toMatch(/象棋|五子棋/);
  expect(xiangqi.githubUrl).toBe('https://github.com/Zzy-min/Chinese-chess');
  expect(xiangqi.demoUrl).toBe('https://www.xiangqiarena.com/');
});

test('homepage metrics match the currently public evidence counts', () => {
  expect(siteData.metrics).toEqual([
    { label: '博客文章', value: String(siteData.posts.length), key: 'posts' },
    { label: '我的项目', value: '6' },
    { label: '掌握语言', value: '4' }
  ]);
});

test('metric card does not hardcode the blog-post count', () => {
  const metricCardSource = readFileSync(resolve(currentDir, '../components/features/MetricCard.tsx'), 'utf8');

  expect(metricCardSource).not.toMatch(/String\(15\)/);
});

test('recruiter-facing profile keeps the honest skill boundary and current contact details', () => {
  expect(siteData.profile.name).toBe('张子阳');
  expect(siteData.site.name).toBe('张子阳的个人网站');
  expect(siteData.profile.email).toEqual({
    user: '2293822701',
    domain: 'qq.com'
  });
  expect(siteData.profile.additionalEmails).toEqual(['zzy19812007@gmail.com']);
  expect(siteData.profile.skills).toEqual(['Java', 'Python', 'TypeScript', 'AI Agent 开发', 'FastAPI / Redis', '微信原生小程序 / React']);
  expect(siteData.site.resume).toBe('/resume.pdf');
  expect(siteData.site.domain).toBe('https://qling.it.com');
  expect(siteData.navigation).toEqual([
    { label: '首页', href: '/' },
    { label: '项目', href: '/projects' },
    { label: '博客', href: '/blog' },
    { label: 'Now', href: '/now' },
    { label: '简历', href: '/resume' }
  ]);
});

test('the current website project only points to the official domain', () => {
  const currentWebsite = siteData.projects.find((project) => project.title === '个人品牌站点（当前）');

  expect(currentWebsite?.demoUrl).toBe('https://qling.it.com');
});

test('CSDN articles have unique source links and preserve public metadata', () => {
  const externalPosts = siteData.posts.filter((post) => !post.slug);
  expect(new Set(externalPosts.map((post) => post.sourceUrl)).size).toBe(externalPosts.length);
  expect(siteData.posts.find((post) => post.sourceUrl.endsWith('/163161740'))).toMatchObject({
    publishedAt: '2026-07-24',
    slug: 'mysql-stage-one',
  });
  expect(siteData.posts.find((post) => post.sourceUrl.endsWith('/163137819'))).toMatchObject({
    title: '网络基础一次理清：IP、端口、套接字与 TCP/UDP',
    publishedAt: '2026-07-23',
    slug: 'network-basics-ip-port-socket',
  });
  expect(externalPosts.length).toBeGreaterThanOrEqual(30);
});

test('all featured projects describe responsibilities, follow priority order, and exclude qingqing', () => {
  const featuredProjects = siteData.projects
    .filter((project) => project.featured)
    .sort((left, right) => (left.featuredOrder ?? 99) - (right.featuredOrder ?? 99));

  expect(featuredProjects.map((project) => project.title)).toEqual([
    'Voling 日记',
    '轻灵 Qling',
    'codex-router',
    '轻·棋局 XiangqiArena',
    'Qling 出海智察',
    'StudyLoop'
  ]);
  expect(siteData.projects.some((project) => project.slug === 'qingqing' || project.title.includes('轻青'))).toBe(false);
  featuredProjects.forEach((project) => {
    expect(project.outcome.length).toBeGreaterThan(30);
    expect(project.slug).toMatch(/^[a-z0-9-]+$/);
    expect(project.role).toMatch(/^我负责/);
    expect(project.verification.length).toBeGreaterThanOrEqual(2);
  });
});

test('the Harness summary links to its original and appears only once', () => {
  const matches = siteData.posts.filter((post) => post.sourceUrl.endsWith('/163927453'));
  expect(matches).toHaveLength(1);
  expect(matches[0].slug).toBe('deepseek-harness-guide');
});

test('recent timeline entries distinguish claims from verifiable evidence and exclude qingqing', () => {
  const recentEntries = siteData.timeline.filter((item) => item.date >= '2026-07-01');

  expect(recentEntries.length).toBeGreaterThanOrEqual(4);
  expect(siteData.timeline.some((item) => item.title.includes('轻青') || item.sourceUrl?.includes('qingqing'))).toBe(false);
  recentEntries.forEach((item) => {
    expect(item.evidence).toBeTruthy();
    expect(item.sourceUrl).toMatch(
      /^https:\/\/(github\.com\/(Zzy-min|duolahypercho|microsoft)\/|blog\.csdn\.net\/Zzydzyg0618\/)/,
    );
  });
});
