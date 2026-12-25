// src/app/draw/[deity]/page.tsx

import RitualController from "@/components/ritual/RitualController"
import JP_RitualController from "@/components/ritual/JP_RitualController"

import type { Metadata } from "next"
import { notFound } from "next/navigation"

interface PageProps {
    params: Promise<{
        deity: string
    }>
}
type DeitySlug = typeof allowed[number]

const allowed = ["guanyin", "chenghuang", "yuelao", "sensoji"] as const

/* 🔥 slug → 顯示名稱 */
const deityMap: Record<string, string> = {
    guanyin: "觀 音",
    chenghuang: "城 隍",
    yuelao: "月 老",
    sensoji: "淺 草 觀 音",
}


// 靜態匯出：只產生這四個頁面，其他路徑回 404
export const dynamicParams = false

export function generateStaticParams() {
    return allowed.map((deity) => ({ deity }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { deity } = await params
    const name = deityMap[deity]?.replaceAll(" ", "")
    return name ? { title: `${name}抽籤｜Temple Oracle` } : {}
}

export default async function DrawPage({ params }: PageProps) {
    const { deity } = await params   // ✅ 必須 await

    if (deity === "sensoji") {
        return <JP_RitualController />
    }

    if (!allowed.includes(deity as DeitySlug)) {
        return notFound()
    }

    return (
        <RitualController
            deity={deity as DeitySlug}
            deityName={deityMap[deity]}
        />
    )
}