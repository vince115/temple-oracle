"use client"

import React from "react"
import { cn } from "@/lib/utils" // 如果沒有 shadcn 工具，請換成一般字串拼接

type JiaobeiResult = "sheng" | "yin" | "laugh" | null

interface Props {
    result: JiaobeiResult
    isSpinning: boolean
}

const JiaobeiPiece = ({ side, isSpinning }: { side: "up" | "down", isSpinning: boolean }) => {
    // side="up" 表示平面朝上 (亮紅)
    // side="down" 表示凸面朝上 (暗紅)
    return (
        <div
            className={cn(
                "w-20 h-10 transition-all duration-500",
                isSpinning ? "animate-jiaobei" : "",
                // 根據正反面給予不同的圓角與顏色
                side === "up"
                    ? "bg-red-600 rounded-[50%_50%_10%_10%] shadow-[inset_0_-4px_4px_rgba(0,0,0,0.2)]"
                    : "bg-red-900 rounded-[10%_10%_50%_50%] shadow-[0_4px_6px_rgba(0,0,0,0.3)]"
            )}
        />
    )
}

export default function JiaobeiPhysics({ result, isSpinning }: Props) {
    return (
        <div className="flex justify-center items-center gap-8 h-30">
            {!isSpinning && !result ? (
                /* 初始狀態：橫放準備 */
                <div className="flex gap-4 opacity-40 grayscale-[0.5]">
                    <div className="w-16 h-8 bg-red-800 rounded-full rotate-45" />
                    <div className="w-16 h-8 bg-red-800 rounded-full -rotate-45" />
                </div>
            ) : (
                /* 擲筊狀態與結果 */
                <div className="flex gap-12">
                    {/* 左側筊杯 */}
                    <JiaobeiPiece
                        isSpinning={isSpinning}
                        side={result === "laugh" ? "up" : "down"}
                    />

                    {/* 右側筊杯 */}
                    <JiaobeiPiece
                        isSpinning={isSpinning}
                        side={result === "sheng" || result === "laugh" ? "up" : "down"}
                    />
                </div>
            )}
        </div>
    )
}