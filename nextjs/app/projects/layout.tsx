import type { ReactNode } from 'react';
import { createPageMetadata } from '@/lib/metadata';
export const metadata = createPageMetadata('项目案例', 'Voling 日记、轻灵 Qling CLI、codex-router 与轻·棋局 XiangqiArena 等可运行、可验证的开发项目。', '/projects');
export default function Layout({ children }: { children: ReactNode }) { return children; }
