import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Thực Chiến 2026 — Team Profile (PM, BA, FE, BE)",
  description:
    "Website giới thiệu tổng quan đội ngũ AI Thực Chiến 2026 và hồ sơ chi tiết từng thành viên PM, BA, FE, BE.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body className="min-h-screen font-sans antialiased selection:bg-sky-500/30 selection:text-sky-100">
        {children}
      </body>
    </html>
  );
}
