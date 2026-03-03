"use client"

import { useState } from "react"
import Image from "next/image"
import JP_FortuneCylinder from "./JP_FortuneCylinder"
import sensoji from "@/data/sensoji.json"

type Step = "intro" | "shaking" | "result"

interface SensojiFortune {
    id: number
    number: number

    title: string
    fortuneLevel: string

    poem: {
        line: string;
        meaning: string
    }[]
    fortuneDetails: Record<string, string>

    images: {
        front: string   // 正面籤圖
        back: string    // 背面籤圖
    }
}

export default function JP_RitualController() {
    const [step, setStep] = useState<Step>("intro")
    const [fortune, setFortune] = useState<SensojiFortune | null>(null)
    const [flipped, setFlipped] = useState(false)

    const drawFortune = () => {
        const random = sensoji[Math.floor(Math.random() * sensoji.length)]
        setFortune(random)
    }

    const startDraw = () => {
        setStep("shaking")

        setTimeout(() => {
            drawFortune()
            setStep("result")
        }, 3000)
    }

    const reset = () => {
        setFortune(null)
        setFlipped(false)
        setStep("intro")
    }

    return (
        <main className="mt-30 px-6">
            <div className="w-full max-w-6xl mx-auto space-y-12">

                {/* Intro */}
                {step === "intro" && (
                    <div className="text-center space-y-6">
                        <h1 className="text-4xl tracking-widest text-red-700">
                            淺 草 觀 音 御 籤
                        </h1>
                        <p className="text-foreground/70">
                            請靜心默念姓名與願望，誠心抽籤。
                        </p>
                        <button
                            onClick={startDraw}
                            className="bg-red-700 text-white px-8 py-3 rounded-md"
                        >
                            開始抽籤
                        </button>
                    </div>
                )}

                {/* Shaking */}
                {step === "shaking" && (
                    <div className="text-center space-y-6">
                        <p className="tracking-widest text-red-700">御籤抽取中</p>
                        < JP_FortuneCylinder shaking />
                    </div>
                )}

                {/* Result */}
                {step === "result" && fortune && (
                    <div className="w-full max-w-5xl mx-auto px-6">
                        <div className="grid grid-cols-1 lg:grid-cols-[420px_1fr] gap-16 items-start">

                            {/* 籤圖 */}
                            <div className="flex flex-col items-center space-y-4">

                                <div
                                    className="relative w-[340px] lg:w-[420px] aspect-[720/1060] cursor-pointer [perspective:1200px]"
                                    onClick={() => setFlipped(!flipped)}
                                >
                                    <div
                                        className={`relative w-full h-full
              transform-gpu transition-transform duration-700
              ${flipped ? "rotate-y-180" : ""}
            `}
                                        style={{ transformStyle: "preserve-3d" }}
                                    >
                                        {/* Front */}
                                        <div
                                            className="absolute inset-0 overflow-hidden
                bg-yellow-300/10
                border border-red-900/10 shadow-sm
              "
                                            style={{ backfaceVisibility: "hidden" }}
                                        >
                                            <Image
                                                src={`/fortune/sensoji/${String(fortune.id).padStart(3, "0")}a.jpg`}
                                                alt="御籤正面"
                                                fill
                                                className="object-contain"
                                            />
                                        </div>

                                        {/* Back */}
                                        <div
                                            className="absolute inset-0 overflow-hidden
                bg-[#E6DCC9]
                border border-red-900/10 shadow-sm
              "
                                            style={{
                                                transform: "rotateY(180deg)",
                                                backfaceVisibility: "hidden",
                                            }}
                                        >
                                            <Image
                                                src={`/fortune/sensoji/${String(fortune.id).padStart(3, "0")}b.jpg`}
                                                alt="御籤背面"
                                                fill
                                                className="object-contain"
                                            />
                                        </div>

                                    </div>
                                </div>

                                <p className="text-sm text-foreground/50">
                                    點擊御籤翻面
                                </p>
                            </div>

                            {/* 解說 */}
                            <div className="text-left leading-relaxed text-foreground/80">

                                <div>
                                    <p className="text-lg tracking-widest">
                                        第 {fortune.id} 籤
                                    </p>
                                    <p className="text-red-700 text-2xl font-semibold">
                                        {fortune.fortuneLevel}
                                    </p>
                                </div>

                                <div className="space-y-6">
                                    {fortune.poem.map((p, i) => (
                                        <div key={i}>
                                            <p className="font-semibold text-lg">
                                                {p.line}
                                            </p>
                                            <p className="text-foreground/70">
                                                {p.meaning}
                                            </p>
                                        </div>
                                    ))}
                                </div>

                                <div className="pt-6 border-t border-foreground/10 space-y-2">
                                    {Object.entries(fortune.fortuneDetails).map(([k, v]) => (
                                        <p key={k}>
                                            <span className="font-semibold">{k}</span>
                                            ：{v}
                                        </p>
                                    ))}
                                </div>

                                <button
                                    onClick={reset}
                                    className="pt-12 text-sm text-foreground/40 hover:text-foreground"
                                >
                                    重新抽籤
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </main>
    )
}