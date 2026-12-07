import type { ReactNode } from 'react';
import { createPageMetadata } from '@/lib/metadata';

export const metadata = createPageMetadata(
  '近况 / Now',
  '张子阳当前正在推进的 AI Agent 工程实验、开源维护与实习求职状态（2026 年 12 月更新）。',
  '/now',
);

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
