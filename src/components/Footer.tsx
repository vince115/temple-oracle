// src/components/Footer.tsx
"use client"
import BmcButton from "@/components/BmcButton"

export default function Footer() {
    return (
        <footer className="mt-20 py-8 text-center text-xs text-neutral-500">
            <div className="space-y-1">
                <span className="text-stone-300">若此籤有所感應</span>
                <BmcButton />
                <p>© {new Date().getFullYear()} Temple Oracle</p>
            </div>
        </footer>
    )
}