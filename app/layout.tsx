import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "뭐라하지 — 대화 주제 생성기",
  description: "어색한 자리에서 뭐라고 해야 할지 모를 때, 상황에 맞는 대화 주제를 뽑아드려요",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
