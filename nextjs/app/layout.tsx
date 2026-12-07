import type { Metadata, Viewport } from 'next';
import { siteData } from '@/lib/data';
import { OG_IMAGE } from '@/lib/metadata';
import '@/app/globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: {
    default: '张子阳 | AI Agent 与全栈工程作品集',
    template: '%s | 张子阳',
  },
  description: siteData.profile.positioning,
  metadataBase: new URL(siteData.site.domain),
  alternates: {
    canonical: '/',
    types: {
      'application/rss+xml': '/rss.xml',
    },
  },
  verification: {
    google: 'j8_26JKTQHL5HONTZXxBep7ok3TUYc1JUhVSGTOw-tg',
    other: {
      'msvalidate.01': 'F112A761376B92CBD8912A3D73CB883E',
    },
  },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: '32x32' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
  },
  manifest: '/manifest.webmanifest',
  openGraph: {
    title: '张子阳 | AI Agent 与全栈工程作品集',
    description: siteData.profile.positioning,
    url: siteData.site.domain,
    siteName: '张子阳 | AI Agent 与全栈工程作品集',
    locale: 'zh_CN',
    type: 'website',
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: '张子阳的开发者作品集' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: '张子阳 | AI Agent 与全栈工程作品集',
    description: siteData.profile.positioning,
    images: [OG_IMAGE],
  },
};

export const viewport: Viewport = {
  themeColor: "#fafaf9",
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: siteData.profile.name,
      url: siteData.site.domain,
      jobTitle: 'AI 应用开发者',
      sameAs: [
        siteData.site.github,
        siteData.site.blog,
        'https://www.npmjs.com/package/@qlingzzy/qling',
        'https://www.youtube.com/watch?v=wFz6Qis-V9M',
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: siteData.site.name,
      url: siteData.site.domain,
      inLanguage: 'zh-CN',
    },
  ];
  return (
    <html lang="zh-CN" data-theme="paper" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('qling-theme');if(t==='ink'||t==='paper'){document.documentElement.dataset.theme=t;}}catch(e){}`,
          }}
        />
        <script
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
          type="application/ld+json"
        />
      </head>
      <body
        className="min-h-screen bg-bg font-sans text-text antialiased"
      >
        <div className="shell">
          <Header />
          <a className="skip-link" href="#main-content">跳到主要内容</a>
          <main id="main-content">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
