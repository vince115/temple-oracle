// src/components/ritual/RitualController.tsx
"use client"

import Image from "next/image"
import { useState } from "react"
import FortuneCylinder from "./FortuneCylinder"
import JiaobeiPhysics from "./JiaobeiPhysics"
import yuelao from "@/data/yuelao.json"
import { chenghuangLots } from "@/data/chenghuang"
import guanyin from "@/data/guanyin.json"
import { cn } from "@/lib/utils"

type JiaobeiResult = "sheng" | "yin" | "laugh" | null
type DeityKey = "guanyin" | "yuelao" | "chenghuang" | "sensoji"

interface GuanyinFortune {
    id: number
    title: string
    poem: string

    fortune: {
        level: string
        palace: string
    }

    poemMeaning: string
    explanation?: string
    interpretation?: string
    summary?: string

    detailedFortune?: Record<string, string>
    keywords?: Partial<Record<string, string>>

    stories?: {
        title: string
        content: string
    }[]
}

interface YueLaoFortune {
    id: number
    level: string
    poem: string
}

interface ChengHuangFortune {
    id: number
    image: string
}



type Fortune =
    | { type: "guanyin"; data: GuanyinFortune }
    | { type: "yuelao"; data: YueLaoFortune }
    | { type: "chenghuang"; data: ChengHuangFortune }


interface Props {
    deity: DeityKey
    deityName: string
}

type Step =
    | "intro"
    | "shaking"
    | "drawn"
    | "confirm"
    | "result"


function toChineseNumber(num: number): string {
    const units = ["", "十", "百"];
    const chars = ["零", "一", "二", "三", "四", "五", "六", "七", "八", "九"];
    if (num <= 10) {
        return num === 10 ? "十" : chars[num];
    }
    if (num < 20) {
        return "十" + chars[num % 10];
    }
    if (num < 100) {
        const tens = Math.floor(num / 10);
        const ones = num % 10;
        return chars[tens] + "十" + (ones ? chars[ones] : "");
    }
    return num.toString();
}

export default function RitualController({ deity, deityName }: Props) {
    const [step, setStep] = useState<Step>("intro")
    const [fortune, setFortune] = useState<Fortune | null>(null)
    const [jiaobeiResult, setJiaobeiResult] = useState<JiaobeiResult>(null)
    const [shengCount, setShengCount] = useState(0) // 新增：紀錄連續聖筊次數
    const [loading, setLoading] = useState(false)


    /* =========================
       神明資料對應
    ========================= */
    const deityMap: {
        guanyin: GuanyinFortune[]
        yuelao: YueLaoFortune[]
        chenghuang: ChengHuangFortune[]
    } = {
        guanyin,
        yuelao,
        chenghuang: chenghuangLots,
    }
    /* =========================
       抽籤
    ========================= */
    const drawFortune = () => {
        const fortunes = deityMap[deity]

        if (!fortunes?.length) {
            console.error("No fortune data for deity:", deity)
            return
        }

        const randomIndex = Math.floor(Math.random() * fortunes.length)
        const selected = fortunes[randomIndex]

        setFortune({
            type: deity,
            data: selected as any,
        })

    }

    // 自動幫詩句加換行（只在句號與分號斷行）
    function formatPoemByType(type: Fortune["type"], poem?: string) {
        if (!poem) return "";

        // 月老：不要切太碎，保留你目前穩定的規則
        if (type === "yuelao") {
            return poem.replace(/([。；])/g, "$1\n").trim();
        }

        // 觀音：做成「一句一行」，方便你 split("\n") 做直排分欄
        if (type === "guanyin") {
            return poem
                .replace(/，/g, "，\n")
                .replace(/；/g, "；\n")
                .replace(/。/g, "。\n")
                .trim();
        }

        return poem;
    }

    let formattedPoem = "";
    if (fortune && "poem" in fortune.data) {
        formattedPoem = formatPoemByType(fortune.type, fortune.data.poem);
    }

    /* =========================
       搖籤流程
    ========================= */
    const startShaking = () => {
        setJiaobeiResult(null) // 關鍵：重新抽籤前先清空先前的擲筊結果
        setShengCount(0) // 重抽籤時歸零
        setStep("shaking")

        setTimeout(() => {
            drawFortune()
            setStep("drawn")
        }, 2000)
    }

    /* =========================
       擲筊
    ========================= */
    const throwBlocks = () => {
        setLoading(true)
        setJiaobeiResult(null) // 清除舊結果，觸發 JiaobeiPhysics 重置

        setTimeout(() => {
            const r = Math.random()
            let currentResult: JiaobeiResult = null
            // 設定機率：聖筊 0.5, 陰筊 0.25, 笑筊 0.25
            if (r < 0.5) {
                // 提高聖筊機率到 50%，增加使用者成就感
                currentResult = "sheng"
                // 使用 functional update 確保獲取最新值
                setShengCount(prev => prev + 1)
            } else if (r < 0.75) {
                currentResult = "yin"
                setShengCount(0) // 失敗，歸零
            } else {
                currentResult = "laugh"
                setShengCount(0) // 失敗，歸零
            }
            setJiaobeiResult(currentResult)
            setLoading(false)
        }, 1200) // 與動畫長度匹配
    }

    const reset = () => {
        setStep("intro")
        setFortune(null)
        setJiaobeiResult(null)
    }


    return (
        <main className="mt-24 px-6">
            <div className="w-full max-w-6xl mx-auto space-y-8 text-center">

                {/* =========================
                    1️⃣ Intro
                ========================= */}
                {step === "intro" && (
                    <>
                        <h1 className="text-4xl tracking-[0.5rem] text-red-700">
                            {deityName}
                        </h1>

                        <p className="text-lg leading-loose text-foreground/70">
                            請虔誠默念姓名與問題，
                            誠心祈求神明指引。
                        </p>

                        <button
                            onClick={startShaking}
                            className="bg-red-700/70 hover:bg-red-600/70 text-white px-8 py-3 rounded-md"
                        >
                            開始求籤
                        </button>
                    </>
                )}

                {/* =========================
                    2️⃣ 搖籤動畫
                ========================= */}
                {step === "shaking" && (
                    <>
                        <p className="tracking-[0.5rem] text-red-700">
                            求籤中
                        </p>

                        <div className="flex justify-center">
                            <FortuneCylinder shaking />
                        </div>

                        <p className="text-sm text-foreground/60">
                            心誠則靈
                        </p>
                    </>
                )}

                {/* =========================
                    3️⃣ 籤棒出現
                ========================= */}
                {step === "drawn" && fortune && (
                    <>
                        <p className="tracking-[0.5rem] text-red-700 text-xl font-sans">
                            您抽中 第 {fortune.data.id} 籤
                        </p>

                        <div className="w-4 h-40 bg-amber-700 mx-auto animate-rise rounded-sm" />

                        <button
                            onClick={() => setStep("confirm")}
                            className="bg-red-700/70 hover:bg-red-600/70 text-white px-8 py-3 rounded-md"
                        >
                            擲筊確認
                        </button>
                    </>
                )}

                {/* =========================
    4️⃣ 擲筊確認
========================= */}
                {step === "confirm" && (
                    <div className="flex flex-col items-center space-y-6">
                        <div className="space-y-2 text-center">
                            <p className="text-xl tracking-widest text-red-700 font-medium">
                                {loading ? "誠心祈求指引..." : "請連續擲出三次聖筊"}
                            </p>
                            {/* 進度顯示器 */}
                            <div className="flex justify-center gap-2 mt-6">
                                {[1, 2, 3].map((num) => (
                                    <div
                                        key={num}
                                        className={cn(
                                            "w-3 h-3 rounded-full border border-red-800 transition-colors duration-500",
                                            shengCount >= num ? "bg-red-600 shadow-[0_0_8px_red]" : "bg-transparent"
                                        )}
                                    />
                                ))}
                            </div>
                        </div>

                        <JiaobeiPhysics result={jiaobeiResult} isSpinning={loading} />

                        <div className="h-24 flex flex-col items-center justify-center">
                            {!loading && (shengCount < 3) && (
                                <button
                                    onClick={throwBlocks}
                                    className="bg-red-800 text-white px-10 py-2 rounded-full hover:bg-red-700 transition-all shadow-md"
                                >
                                    {jiaobeiResult ? "繼續擲筊" : "開始擲筊"}
                                </button>
                            )}

                            {!loading && jiaobeiResult && (
                                <div className="text-center mt-4">
                                    <p className="text-lg font-bold">
                                        {jiaobeiResult === "sheng" && (shengCount < 3 ? `第 ${shengCount} 個聖筊！請繼續` : "【 三聖筊 】神明確認此籤！")}
                                        {jiaobeiResult === "laugh" && "【 笑 筊 】神明笑而不答，進度重置。"}
                                        {jiaobeiResult === "yin" && "【 陰 筊 】神明不認同，請重抽籤詩。"}
                                    </p>

                                    {/* 陰筊強制重抽 */}
                                    {jiaobeiResult === "yin" && (
                                        <button onClick={startShaking} className="mt-2 text-red-700 border-b border-red-700 pb-1">
                                            重新抽籤
                                        </button>
                                    )}

                                    {/* 在笑筊的結果區域 */}
                                    {jiaobeiResult === "laugh" && (
                                        <div className="flex flex-col items-center gap-4">
                                            <button onClick={throwBlocks} className="..."> 繼續擲筊 </button>
                                            <button
                                                onClick={startShaking}
                                                className="text-sm text-stone-400 hover:text-red-700 transition-colors"
                                            >
                                                手氣不順，換一支籤重新求取
                                            </button>
                                        </div>
                                    )}




                                    {/* 滿三聖筊顯示看籤解 */}
                                    {shengCount === 3 && (
                                        <button
                                            onClick={() => setStep("result")}
                                            className="mt-4 bg-red-800 text-white px-10 py-2 rounded-md hover:bg-red-700 transition-all animate-bounce"
                                        >
                                            觀看籤解
                                        </button>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {/* =========================
                    5️⃣ 結果
                ========================= */}
                {step === "result" && fortune && (
                    <div className="w-full max-w-3xl mx-auto text-center space-y-10">

                        {/* 籤號 */}
                        <p className="text-lg tracking-[1rem] px-12 text-foreground/60">
                            第 {fortune.data.id} 籤
                        </p>

                        {/* 城隍 */}
                        {fortune.type === "chenghuang" && (
                            <div className="relative w-[340px] max-w-xl mx-auto aspect-[275/590] border border-gray-800/40 shadow-md">
                                <Image
                                    src={fortune.data.image}
                                    alt={`城隍第 ${fortune.data.id} 籤`}
                                    fill
                                    className="object-contain"
                                />
                            </div>
                        )}

                        {/* 月老 */}
                        {fortune.type === "yuelao" && (
                            <div className="flex justify-center mt-10">
                                <div className="relative w-[280px] min-h-[470px] bg-stone-100 border-2 border-stone-400 shadow-md">

                                    {/* 內框線 */}
                                    <div className="absolute inset-3 border border-red-700/30 pointer-events-none" />

                                    {/* 內容區 */}
                                    <div className="relative h-full flex flex-col text-center">

                                        {/* Header 區 */}
                                        <div className="relative">

                                            {/* 標題 */}
                                            <div className="relative py-2">
                                                <p className="pt-3 text-sm tracking-widest text-stone-600">
                                                    月老聖籤一百籤
                                                </p>
                                                <div className="absolute left-3 right-3 bottom-0 border-b border-red-700/30" />
                                            </div>

                                            {/* 籤號 */}
                                            <div className="relative py-2">
                                                <p className="text-lg tracking-widest text-stone-600">
                                                    第 {toChineseNumber(fortune.data.id)} 籤
                                                </p>
                                                <div className="absolute left-3 right-3 bottom-0 border-b border-red-700/30" />
                                            </div>

                                            {/* 吉凶 */}
                                            <div className="relative py-2">
                                                <p className="pb-1 text-lg font-semibold text-red-700">
                                                    {fortune.data.level}
                                                </p>
                                                <div className="absolute left-3 right-3 bottom-0 border-b border-red-700/30" />
                                            </div>
                                        </div>

                                        {/* 詩文區 */}
                                        <div className="flex-1 flex justify-center items-start text-stone-600 py-6">
                                            <div
                                                className="text-xl tracking-[0.3rem] whitespace-pre-line"
                                                style={{
                                                    writingMode: "vertical-rl",
                                                    textOrientation: "upright",
                                                }}
                                            >
                                                {formattedPoem}
                                            </div>
                                        </div>

                                    </div>
                                </div>
                            </div>
                        )}

                        {/* 觀音 */}

                        {fortune.type === "guanyin" && (
                            <div className="space-y-10">

                                {/* 籤卡區 */}
                                <div className="flex justify-center">
                                    <div className="relative w-[280px] min-h-[470px] bg-stone-100 border-2 border-red-800/70 shadow-md">

                                        {/* 內框線 */}
                                        <div className="absolute inset-3 border border-red-700/30 pointer-events-none" />

                                        <div className="relative h-full flex flex-col text-center">

                                            {/* Header */}
                                            <div className="relative">

                                                <div className="relative py-2">
                                                    <p className="pt-3 text-sm tracking-widest text-stone-600">
                                                        觀音靈籤一百籤
                                                    </p>
                                                    <div className="absolute left-3 right-3 bottom-0 border-b border-red-700/30" />
                                                </div>

                                                <div className="relative py-2">
                                                    <p className="text-lg tracking-widest text-stone-600">
                                                        第 {toChineseNumber(fortune.data.id)} 籤
                                                    </p>
                                                    <div className="absolute left-3 right-3 bottom-0 border-b border-red-700/30" />
                                                </div>

                                            </div>

                                            {/* 詩文區（直排） */}
                                            <div className="flex-1 flex justify-center items-stretch text-stone-600 px-2">
                                                <div className="flex w-full">

                                                    {/* 左側詩文：增加 py-10 強化上下留白感 */}
                                                    <span className="my-4">
                                                        <div
                                                            className="flex-1 text-xl tracking-[0.3rem] whitespace-pre-line flex justify-center my-10"
                                                            style={{
                                                                writingMode: "vertical-rl",
                                                                textOrientation: "upright",
                                                            }}
                                                        >
                                                            {formattedPoem}
                                                        </div>
                                                    </span>
                                                    {/* 右側欄位：回歸最原始的單列結構 */}
                                                    <div
                                                        className="border-l border-red-700/30 pl-4"
                                                        style={{
                                                            writingMode: "vertical-rl",
                                                            textOrientation: "upright",
                                                        }}
                                                    >
                                                        {/* 凶吉 */}
                                                        <span className="text-lg font-semibold text-red-700 mb-4">
                                                            {fortune.data.fortune.level}
                                                        </span>

                                                        {/* 詩標題 */}
                                                        {/* <div className="h-12" /> */}

                                                        <span className="text-xl text-stone-700 font-bold leading-tight">
                                                            {fortune.data.title}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                            {/* 下方橫線：移除 pt-2 的位移，確保與側線對接 */}
                                            <div className="relative">
                                                <div className="absolute left-3 right-3 top-0 border-t border-red-700/30" />
                                            </div>


                                            {/* 判詞區 */}
                                            {fortune.data.detailedFortune && (
                                                <div className="pt-2">
                                                    {(() => {
                                                        const entries = Object.entries(fortune.data.detailedFortune)
                                                        const rows = []

                                                        // 每列 8 個欄位
                                                        for (let i = 0; i < entries.length; i += 8) {
                                                            rows.push(entries.slice(i, i + 8))
                                                        }

                                                        return rows.map((row, rowIndex) => (
                                                            <div
                                                                key={rowIndex}
                                                                className="flex justify-center items-start mb-6" // 關鍵：items-start 確保頂部對齊
                                                            >
                                                                {/* 這是內層的 key-value 循環 */}
                                                                {row.map(([key, value]) => (
                                                                    <div
                                                                        key={key}
                                                                        className="mx-2 "
                                                                        style={{
                                                                            writingMode: "vertical-rl",
                                                                            textOrientation: "upright",
                                                                        }}
                                                                    >
                                                                        <span className="text-stone-700 text-sm">
                                                                            {key}
                                                                        </span>
                                                                        <span className="text-red-700 text-sm mt-2">
                                                                            {value}
                                                                        </span>
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        ))
                                                    })()}
                                                </div>
                                            )}

                                        </div>
                                    </div>
                                </div>

                                {/* 下方解說區（橫排） */}
                                <div className="max-w-2xl mx-auto space-y-6 text-foreground/70 leading-relaxed">

                                    <p>{fortune.data.poemMeaning}</p>

                                    <p>{fortune.data.summary}</p>

                                    {fortune.data.explanation && (
                                        <p>{fortune.data.explanation}</p>
                                    )}

                                </div>
                            </div>
                        )}





                        <button
                            onClick={reset}
                            className="mt-10 text-sm text-foreground/40 hover:text-foreground transition"
                        >
                            重新開始
                        </button>
                    </div>
                )}

            </div>
        </main >
    )
}