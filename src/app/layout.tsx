// src/app/layout.tsx
import "./globals.css"
import "@/styles/token.css"
import "@/styles/base.css"
import "@/styles/atmosphere.css"
import "@/styles/animations.css"

import { Noto_Serif_TC } from "next/font/google"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"

const noto = Noto_Serif_TC({
  subsets: ["latin"],
  weight: ["400", "500"],
})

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