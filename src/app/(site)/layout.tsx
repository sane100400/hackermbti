import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "HACKER MBTI - 당신의 해커 유형은?",
  description: "15문항으로 알아보는 나의 해커 성향 테스트. 6가지 해커 유형 중 당신은?",
  openGraph: {
    title: "HACKER MBTI - 당신의 해커 유형은?",
    description: "15문항으로 알아보는 나의 해커 성향 테스트.",
    type: "website",
  },
};

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <head>
        <link
          rel="stylesheet"
          as="style"
          crossOrigin="anonymous"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css"
        />
      </head>
      <body className="antialiased">
        <div className="mobile-frame">
          {children}
        </div>
      </body>
    </html>
  );
}
