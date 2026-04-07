import type { Metadata } from "next";

export const metadata: Metadata = { title: "HACKER MBTI - Admin" };

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body style={{ margin: 0, background: "#09090b", color: "#d4d4d8", fontFamily: "system-ui, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
