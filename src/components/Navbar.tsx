// src/components/Navbar.tsx
"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { DarkModeToggle } from "./DarkModeToggle"

const deities = [
    { slug: "guanyin", name: "觀音", enabled: true },
    { slug: "chenghuang", name: "城隍", enabled: true },
    { slug: "yuelao", name: "月老", enabled: true },
    { slug: "sensoji", name: "淺草", enabled: true },
]

export default function Navbar() {
    const pathname = usePathname()

    return (
        <header className="fixed top-0 left-0 w-full z-50 bg-white/10 ">
            <div className="max-w-6xl mx-auto flex items-center justify-between px-10 py-4">

                <Link href="/" className="text-base tracking-[0.25em] transition">
                    TEMPLE ORACLE
                </Link>

                <nav className="hidden md:flex gap-10 text-base tracking-[0.25rem] font-sans">

                    {deities.map((d) => {
                        const isActive = pathname === `/draw/${d.slug}`

                        if (!d.enabled) {
                            return (
                                <span key={d.slug} className="opacity-30 cursor-not-allowed">
                                    {d.name}
                                </span>
                            )
                        }

                        return (
                            <Link
                                key={d.slug}
                                href={`/draw/${d.slug}`}
                                className={`transition duration-500 ${isActive
                                    ? "text-red-700 font-semibold text-lg -translate-y-[0.1rem]"
                                    : "opacity-70 hover:opacity-100"
                                    }`}
                            >
                                {d.name}
                            </Link>
                        )
                    })}
                </nav>

                <div className="flex items-center gap-6 font-sans text-xs tracking-[0.3em]">
                    <DarkModeToggle />
                    <button className="transition">MENU</button>
                </div>
            </div>

            <div className="h-px bg-gradient-to-r from-transparent via-gray-300 dark:via-gray-700 to-transparent opacity-40" />
        </header>
    )
}