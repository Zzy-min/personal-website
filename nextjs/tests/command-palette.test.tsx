import React from 'react';
import { describe, expect, test } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { CommandPalette } from '@/components/features/CommandPalette';

// Minimal polyfills for cmdk in jsdom
if (!HTMLElement.prototype.scrollIntoView) {
  HTMLElement.prototype.scrollIntoView = () => {};
}
if (typeof globalThis.ResizeObserver === 'undefined') {
  globalThis.ResizeObserver = class ResizeObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
}

describe('CommandPalette full-index search', () => {
  test('opens with valid Tailwind v3 backdrop, pins quick actions, and searches real CSDN blogs', () => {
    render(<CommandPalette />);

    fireEvent.click(screen.getByRole('button', { name: '快捷搜索' }));

    const dialog = screen.getByRole('dialog', { name: '全站快捷命令与搜索' });
    expect(dialog).toBeInTheDocument();
    expect(dialog.className).toContain('backdrop-blur-sm');
    expect(dialog.className).not.toContain('backdrop-blur-xs');

    expect(screen.getByText(/复制 Gmail/)).toBeInTheDocument();
    expect(screen.getByText(/下载 PDF 简历/)).toBeInTheDocument();
    expect(screen.getByText(/切换明暗主题/)).toBeInTheDocument();

    const input = screen.getByPlaceholderText(/搜索全部项目/);
    fireEvent.change(input, { target: { value: 'MySQL' } });

    expect(screen.getByText(/MySQL 学习笔记 01/)).toBeInTheDocument();
    expect(screen.getByText('CSDN ↗')).toBeInTheDocument();
  });
});
