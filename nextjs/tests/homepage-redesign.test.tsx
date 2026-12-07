import React from 'react';
import { describe, expect, test } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { render, screen, within } from '@testing-library/react';
import HomePage from '@/app/page';
import BlogPage from '@/app/blog/page';
import ResumePage from '@/app/resume/page';
import { Header } from '@/components/layout/Header';
import { siteData } from '@/lib/data';

describe('homepage redesign plan', () => {
  test('featured projects expose case-study evidence fields', () => {
    const featuredProjects = siteData.projects.filter((project) => project.featured);

    expect(featuredProjects.length).toBeGreaterThan(0);

    featuredProjects.forEach((project) => {
      expect(project).toMatchObject({
        problem: expect.any(String),
        outcome: expect.any(String),
        highlights: expect.any(Array),
        featuredOrder: expect.any(Number),
      });
      expect(project.highlights.length).toBeGreaterThanOrEqual(2);
    });
  });

  test('homepage contains exactly four focused sections', () => {
    const { container } = render(<HomePage />);

    expect(
      screen.getByRole('heading', {
        name: '把想法做成能运行、能验证的项目',
      })
    ).toBeInTheDocument();

    const sections = [...container.querySelectorAll('[data-home-section]')];
    expect(sections.map((section) => section.getAttribute('data-home-section'))).toEqual([
      'hero',
      'projects',
      'writing',
      'contact',
    ]);
    expect(screen.getByRole('heading', { name: '精选项目' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: '最近文章' })).toBeInTheDocument();
    expect(screen.queryByText('我的能力')).not.toBeInTheDocument();
    expect(screen.queryByText('成长轨迹')).not.toBeInTheDocument();
    expect(screen.queryByText('下一步')).not.toBeInTheDocument();
  });

  test('hero offers both direct PDF download and an online preview', () => {
    const { container } = render(<HomePage />);

    const resumeLink = screen.getByRole('link', { name: '下载 PDF 简历' });
    expect(resumeLink).toHaveAttribute('href', siteData.site.resume);
    expect(resumeLink).toHaveAttribute('download');
    expect(screen.getByRole('link', { name: '在线预览' })).toHaveAttribute('href', '/resume');
    expect(container.querySelector('.hero-title-lead')).toHaveTextContent('把想法做成');
    expect(container.querySelector('.hero-title-focus')).toHaveTextContent('能运行、能验证的项目');
  });

  test('homepage header uses the updated personal name and removes the hero eyebrow copy', () => {
    render(
      <>
        <Header />
        <HomePage />
      </>
    );

    expect(screen.getByText('张子阳')).toBeInTheDocument();
    expect(screen.getByText('AI 应用开发者')).toBeInTheDocument();
    expect(screen.queryByText('面向招聘方的证据型主页')).not.toBeInTheDocument();
  });

  test('homepage project rows expose outbound project links', () => {
    render(<HomePage />);

    const supportingProject = siteData.projects
      .filter((project) => project.featured)
      .sort((left, right) => (left.featuredOrder ?? 99) - (right.featuredOrder ?? 99))[1];

    expect(supportingProject).toBeDefined();

    const cardHeading = screen.getByRole('heading', { name: supportingProject!.title });
    const card = cardHeading.closest('article');

    expect(card).not.toBeNull();
    expect(within(card!).getByRole('link', { name: '源码 ↗' })).toHaveAttribute(
      'href',
      supportingProject!.githubUrl
    );
    expect(within(card!).getByRole('link', { name: '项目链接 ↗' })).toHaveAttribute(
      'href',
      supportingProject!.demoUrl
    );
  });

  test('header keeps five primary links including /timeline and exposes quick email copy', () => {
    render(<Header />);

    const navigation = screen.getByRole('navigation', { name: '主导航' });
    expect(within(navigation).getAllByRole('link').map((link) => link.textContent)).toEqual([
      '首页',
      '项目',
      '博客',
      '时间线',
      '简历',
    ]);
    expect(within(navigation).queryByRole('link', { name: '关于我' })).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: '一键复制联系邮箱 zzy19812007@gmail.com' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '快捷搜索' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /切换到.*主题/ })).toBeInTheDocument();
  });

  test('static export navigation avoids next/link imports', () => {
    const files = [
      'app/page.tsx',
      'components/features/Hero.tsx',
      'components/layout/Footer.tsx',
      'components/layout/Header.tsx',
      'components/ui/Button.tsx',
    ];

    files.forEach((relativePath) => {
      const absolutePath = path.join(process.cwd(), relativePath);
      const source = fs.readFileSync(absolutePath, 'utf8');

      expect(source).not.toContain("from 'next/link'");
    });
  });

  test('blog summaries avoid repeated AI-style openings and fallback commentary', () => {
    render(<BlogPage />);

    const recentSummaries = siteData.posts.slice(0, 12).map((post) => post.summary);
    const repeatedFirstPersonOpenings = recentSummaries.filter((summary) =>
      /^我(?:整理|介绍|记录|总结|回顾)/.test(summary)
    );

    expect(repeatedFirstPersonOpenings).toHaveLength(0);
    expect(screen.queryByText('这篇文章对应当前阶段的重要学习节点。')).not.toBeInTheDocument();
  });

  test('resume page removes the redundant online browsing hint', () => {
    render(<ResumePage />);

    expect(screen.queryByText('可直接在线浏览，也可以下载 PDF 后离线查看。')).not.toBeInTheDocument();
  });

  test('homepage uses 3-layer showcase: flagship visual stages, codex-router PR ledger, and 3-col grid', () => {
    const { container } = render(<HomePage />);
    const flagshipImages = [...container.querySelectorAll('.project-list img')].map((img) =>
      img.getAttribute('src')
    );

    expect(flagshipImages).toEqual([
      '/projects/voling/architecture.svg',
      '/projects/qling/architecture.svg',
    ]);

    const ossLedger = container.querySelector('[data-project-layer="oss-ledger"]');
    expect(ossLedger).not.toBeNull();
    expect(within(ossLedger as HTMLElement).getByRole('link', { name: /#178/ })).toBeInTheDocument();
    expect(within(ossLedger as HTMLElement).getByRole('link', { name: /#264/ })).toBeInTheDocument();
    expect(within(ossLedger as HTMLElement).getByRole('link', { name: /#295/ })).toBeInTheDocument();
    expect(within(ossLedger as HTMLElement).getByRole('link', { name: /#372/ })).toBeInTheDocument();

    const prodGrid = container.querySelector('[data-project-layer="production-grid"]');
    expect(prodGrid).not.toBeNull();
    expect(within(prodGrid as HTMLElement).getByRole('heading', { name: '轻·棋局 XiangqiArena' })).toBeInTheDocument();
  });

  test('homepage links directly to CSDN articles and exposes zero-second contact in Hero & footer', () => {
    render(<HomePage />);

    const essayLink = screen.getByRole('link', {
      name: /DeepSeek Harness 实践指南/,
    });
    expect(essayLink).toHaveAttribute('href', 'https://blog.csdn.net/Zzydzyg0618/article/details/163927453');
    expect(essayLink).toHaveAttribute('target', '_blank');
    expect(screen.getByRole('button', { name: '一键复制联系邮箱 zzy19812007@gmail.com' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /复制邮箱 zzy19812007@gmail\.com/ })).toBeInTheDocument();
  });
});
