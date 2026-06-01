import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const geist = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "单词本",
  description: "以语境方式记忆英语单词",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh">
      <body className={`${geist.className} bg-stone-50 min-h-screen`}>
        <header className="border-b border-stone-200 bg-white sticky top-0 z-10">
          <nav className="max-w-2xl mx-auto px-4 h-14 flex items-center justify-between">
            <Link href="/" className="font-semibold text-stone-800 text-lg">
              单词本
            </Link>
            <div className="flex gap-6 text-sm text-stone-600">
              <Link href="/" className="hover:text-stone-900">
                添加
              </Link>
              <Link href="/review" className="hover:text-stone-900">
                复习
              </Link>
              <Link href="/words" className="hover:text-stone-900">
                词库
              </Link>
            </div>
          </nav>
        </header>
        <main className="max-w-2xl mx-auto px-4 py-8">{children}</main>
      </body>
    </html>
  );
}
