// src/app/layout.tsx
import "./globals.css"
import "@/styles/token.css"
import "@/styles/base.css"
import "@/styles/atmosphere.css"
import "@/styles/animations.css"

import type { Metadata } from "next"
import { Noto_Serif_TC } from "next/font/google"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"

const noto = Noto_Serif_TC({
  subsets: ["latin"],
  weight: ["400", "500"],
})

const title = "線上抽籤｜Temple Oracle"
const description = "以東方宗廟抽籤儀式為靈感的線上抽籤體驗。"

export const metadata: Metadata = {
  metadataBase: new URL("https://vince115-temple-oracle.pages.dev"),
  title,
  description,
  // "./" 會依目前頁面解析，子頁面才會有自己的網址
  alternates: { canonical: "./" },
  openGraph: { type: "website", locale: "zh_TW", siteName: "Temple Oracle", url: "./", title, description },
  twitter: { card: "summary", title, description },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-Hant" suppressHydrationWarning>
      <body
        className={`${noto.className} min-h-screen flex flex-col bg-background text-foreground`}
      >
        <Navbar />

        {/* atmospheric background */}
        <div className="fixed inset-0 -z-10 pointer-events-none atmosphere" />

        <main className="flex-1 flex items-center justify-center">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  )
}