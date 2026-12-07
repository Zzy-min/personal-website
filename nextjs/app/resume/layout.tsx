import type { ReactNode } from 'react';
import { createPageMetadata } from '@/lib/metadata';
export const metadata = createPageMetadata('简历', '张子阳 AI Agent 开发实习生简历预览与 PDF 下载（2026 年 12 月更新）。', '/resume');
export default function Layout({ children }: { children: ReactNode }) { return children; }
