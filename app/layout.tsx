import type { Metadata, Viewport } from 'next'
import { Nanum_Gothic_Coding } from 'next/font/google'
import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css'
import './globals.css'

// 아스키 그림에만 쓴다. 나머지 글자는 Pretendard다. (docs/design.md)
const nanumCoding = Nanum_Gothic_Coding({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-nanum-coding',
  display: 'swap',
})

export const metadata: Metadata = {
  title: '당일치기 코스 카드',
  description: '출발 지역, 기분, 동행만 고르면 오늘 갈 당일치기 코스 카드를 한 장씩 뽑아 드려요.',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'light',
  themeColor: '#FFFDF5',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ko" className={`${nanumCoding.variable} bg-background`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
