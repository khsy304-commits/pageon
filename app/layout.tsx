import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const siteUrl = 'https://pageon-one.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'PageOn | 페이지 하나로 브랜드를 바꿉니다',
    template: '%s | PageOn',
  },
  description:
    '고객이 신뢰하고 문의하게 되는 프리미엄 랜딩페이지. 소상공인·1인 사업자를 위한 전환 중심 설계. 카피라이팅 포함.',
  keywords: [
    '랜딩페이지 제작', '프리미엄 랜딩페이지', '소상공인 홈페이지',
    '1인사업자 브랜딩', '전환율 최적화', '홈페이지 제작', 'PageOn',
  ],
  alternates: {
    canonical: siteUrl,
    languages: { ko: `${siteUrl}/` },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    title: 'PageOn | 페이지 하나로 브랜드를 바꿉니다',
    description: '고객이 찾아오는 프리미엄 랜딩페이지. PageOn이 브랜드의 첫인상을 완성합니다.',
    url: siteUrl,
    siteName: 'PageOn',
    locale: 'ko_KR',
    type: 'website',
    images: [
      {
        url: '/pageon-og.png.png',
        width: 1200,
        height: 630,
        alt: 'PageOn — 페이지 하나로 브랜드를 바꿉니다',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PageOn | 페이지 하나로 브랜드를 바꿉니다',
    description: '고객이 신뢰하고 문의하게 되는 프리미엄 랜딩페이지.',
    images: ['/pageon-og.png.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko" className={inter.variable}>
      <body className="font-sans antialiased" style={{ backgroundColor: '#07070E', color: '#F8FAFC' }}>
        {children}
      </body>
    </html>
  );
}
