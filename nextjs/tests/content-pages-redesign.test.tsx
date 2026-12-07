import React from 'react';
import { describe, expect, test } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import AboutPage from '@/app/about/page';
import BlogPage from '@/app/blog/page';
import ProjectsPage from '@/app/projects/page';
import ProjectCasePage from '@/app/projects/[slug]/page';
import ResumePage from '@/app/resume/page';
import TimelinePage from '@/app/timeline/page';
import { siteData } from '@/lib/data';

describe('content page redesign plan', () => {
  test('project case study pages number rendered sections sequentially with no skipped indices', async () => {
    for (const slug of ['voling', 'qling', 'codex-router', 'xiangqi-arena', 'qling-crossborder-insight', 'studyloop']) {
      const element = await ProjectCasePage({ params: Promise.resolve({ slug }) });
      const { container, unmount } = render(element);
      const labels = [...container.querySelectorAll('.case-label')].map(
        (node) => (node.textContent ?? '').split('/')[0].trim()
      );
      const expected = labels.map((_, idx) => String(idx + 1).padStart(2, '0'));
      expect(labels).toEqual(expected);
      unmount();
    }
  });

  test('projects page presents featured case studies before the full archive', () => {
    const { container } = render(<ProjectsPage />);
    const text = container.textContent ?? '';

    expect(screen.getByRole('heading', { name: '我把想法做成可以运行的项目' })).toBeInTheDocument();
    expect(text.indexOf('我的项目')).toBeGreaterThanOrEqual(0);
    expect(text.indexOf('项目档案')).toBeGreaterThan(text.indexOf('我的项目'));
    expect(text).toContain(siteData.projects[0].problem);
    expect(text).toContain(siteData.projects[0].outcome);
  });

  test('blog page highlights editorial picks with explanation before the searchable archive', () => {
    const { container } = render(<BlogPage />);
    const text = container.textContent ?? '';

    expect(screen.getByRole('heading', { name: '写作是我复盘和表达技术理解的方式' })).toBeInTheDocument();
    expect(text.indexOf('精选文章')).toBeGreaterThanOrEqual(0);
    expect(text.indexOf('全部文章')).toBeGreaterThan(text.indexOf('精选文章'));
    const featuredWithReason = siteData.posts.find((post) => post.featured && post.featuredReason);
    expect(text).toContain(featuredWithReason?.featuredReason ?? '');
    expect(screen.getByPlaceholderText(/搜索文章/)).toBeInTheDocument();
  });

  test('project archive cards keep evidence details and outbound links for non-featured work', () => {
    render(<ProjectsPage />);

    const archiveProject = siteData.projects.find((project) => !project.featured);

    expect(archiveProject).toBeDefined();

    const cardHeading = screen.getByRole('heading', { name: archiveProject!.title });
    const card = cardHeading.closest('article');

    expect(card).not.toBeNull();
    expect(within(card!).getByText(archiveProject!.problem)).toBeInTheDocument();
    expect(within(card!).getByText(archiveProject!.outcome)).toBeInTheDocument();
    expect(within(card!).getByRole('link', { name: '查看源码' })).toHaveAttribute(
      'href',
      archiveProject!.githubUrl
    );
    expect(within(card!).getByRole('link', { name: '打开链接' })).toHaveAttribute(
      'href',
      archiveProject!.demoUrl
    );
  });

  test('projects page collapses long technology filter lists until expanded', () => {
    render(<ProjectsPage />);

    expect(screen.getByRole('button', { name: '更多技术' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Self-hosted' })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: '更多技术' }));

    expect(screen.getByRole('button', { name: 'Self-hosted' })).toBeInTheDocument();
  });

  test('blog archive entries link directly to CSDN, support multi-word search, and show an empty state', () => {
    render(<BlogPage />);

    const archivePost = siteData.posts.find((post) => !post.featured);

    expect(archivePost).toBeDefined();

    const cardHeading = screen.getByRole('heading', { name: archivePost!.title });
    const card = cardHeading.closest('article');

    expect(card).not.toBeNull();
    expect(within(card!).getByRole('link', { name: 'CSDN ↗' })).toHaveAttribute(
      'href',
      archivePost!.sourceUrl
    );

    const searchInput = screen.getByPlaceholderText(/搜索文章/);
    fireEvent.change(searchInput, {
      target: { value: 'Java 线程' },
    });
    expect(screen.getByText(/线程进阶/)).toBeInTheDocument();

    fireEvent.change(searchInput, {
      target: { value: '不存在的文章关键词' },
    });

    expect(screen.getByText('没有找到相关文章')).toBeInTheDocument();
    expect(
      screen.getByText('可以换一个关键词，或者直接浏览精选文章了解我的主要输出方向。')
    ).toBeInTheDocument();
  });

  test('blog page collapses long tag filter lists until expanded', () => {
    render(<BlogPage />);

    expect(screen.getByRole('button', { name: '更多标签' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'VSCode' })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: '更多标签' }));

    expect(screen.getByRole('button', { name: 'VSCode' })).toBeInTheDocument();
  });

  test('about page explains direction, method, and why the site exists', () => {
    render(<AboutPage />);

    expect(screen.getByRole('heading', { name: '我正在成为什么样的开发者' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: '当前方向' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: '为什么做这个站' })).toBeInTheDocument();
    expect(screen.getByText('软件工程学生 / AI 应用开发者')).toBeInTheDocument();
    expect(screen.queryByText('生日')).not.toBeInTheDocument();
    expect(screen.queryByText('2007/5/4')).not.toBeInTheDocument();
    expect(screen.getByText('河南郑州')).toBeInTheDocument();
  });

  test('timeline page presents pinned current focus and milestones', () => {
    const { container } = render(<TimelinePage />);
    const text = container.textContent ?? '';

    expect(screen.getByRole('heading', { name: '我的学习与开发记录' })).toBeInTheDocument();
    expect(text).toContain('进行中 · 2026.12');
    expect(text).toContain('相关记录');
    expect(text).toContain(siteData.timeline[0].title);
  });

  test('resume page uses a browser-independent image preview instead of an embedded PDF plugin', () => {
    const { container } = render(<ResumePage />);

    expect(
      screen.getByRole('img', { name: '张子阳 AI Agent 开发实习生简历预览' })
    ).toHaveAttribute('src', '/resume-preview.jpg');
    expect(container.querySelector('object[type="application/pdf"]')).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: '打开 PDF 原文件' })).toHaveAttribute(
      'href',
      siteData.site.resume
    );
  });

  test('projects and timeline pages surface locally discovered project evidence', () => {
    const { container: projectsContainer } = render(<ProjectsPage />);
    const projectsText = projectsContainer.textContent ?? '';

    expect(projectsText).toContain('轻·棋局 XiangqiArena');
    expect(projectsText).toContain('浏览器版 UI 重构（2026-03）');

    const { container: timelineContainer } = render(<TimelinePage />);
    const timelineText = timelineContainer.textContent ?? '';

    expect(timelineText).toContain('完成浏览器版 UI 重构');
    expect(timelineText).toContain('修复浏览器端 AI 队列稳定性');
  });

  test('blog metadata stays aligned with the current CSDN article ids', () => {
    const expectedSources = new Map([
      ['线程进阶: 无人机自动防空平台开发教程V2', '157579489'],
      ['线程之舞：程序运行的韵律与光影', '157543760'],
      ['Markdow文档初学', '157222951'],
      ['JAVA实战：文件管理系统1.0', '155426126'],
      ['C语言经典算法：汉诺塔问题', '155109096'],
      ['C语言初步学习：数组的增删查改', '153349592'],
      ['C语言基础知识梳理1.0', '153136471'],
      ['Java数据类型与基本语法知识回顾', '150274200'],
      ['初步Java学习:图像处理2.0', '150072013'],
      ['初步Java学习：图像处理1.0', '149974142'],
      ['初步Java学习：面向对象编程（3）', '149884586'],
      ['初步JAVA学习：面向对象编程（2）', '149782562'],
      ['初步JAVA学习：面向对象编程（1）', '149632696'],
      ['Java注释的力量：提升代码可读性', '149478249'],
      ['AI编程神器：通义灵码Java开发实战', '149177415'],
      ['10招打造你的专属IDEA编程环境', '149169677'],
      ['Java中的AI集成', '149120293'],
      ['初步了解Java运算与逻辑关系', '148746755'],
    ]);

    expectedSources.forEach((articleId, title) => {
      const post = siteData.posts.find((item) => item.title === title);

      expect(post).toBeDefined();
      expect(post!.sourceUrl).toContain(articleId);
    });

    expect(siteData.metrics.find((metric) => metric.key === 'posts')?.value).toBe(
      String(siteData.posts.length)
    );
    expect(siteData.posts.find((post) => post.title === 'Java数据类型与基本语法知识回顾')?.publishedAt).toBe(
      '2025-08-12'
    );
    expect(siteData.posts.find((post) => post.title === '初步了解Java运算与逻辑关系')?.publishedAt).toBe(
      '2025-06-18'
    );
  });
});
