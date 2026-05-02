import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/header';

export const metadata: Metadata = {
  title: 'kuzi-market — 컬렉터블 추첨',
  description: '비수도권 애니메이션 굿즈 컬렉터를 위한 원격 참여형 컬렉터블 추첨 서비스',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <Header />
        <main>{children}</main>
      </body>
    </html>
  );
}
