// src/app/page.tsx
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="flex-1 flex items-center justify-center px-6">
      <div className="text-center max-w-2xl">

        <div className="mb-16">
          <p className="text-base tracking-[0.5em] text-foreground/60">
            TEMPLE ORACLE
          </p>
          <div className="mt-6 w-16 h-px bg-foreground/20 mx-auto" />
        </div>

        <h1 className="text-4xl md:text-5xl font-light tracking-[0.4em] text-foreground">
          線 上 抽 籤
        </h1>

        <p className="mt-10 text-sm text-foreground/60 leading-loose">
          靜默片刻<br />
          讓思緒沉澱
        </p>

        <div className="mt-20">
          <Link
            href="/temples"
            className="inline-block text-sm border border-foreground/30 px-10 py-3 hover:border-foreground transition-all duration-700"
          >
            進入
          </Link>
        </div>

      </div>
    </div>
  )
}