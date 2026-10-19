"use client"

import { useEffect, useState } from "react"

// null = 尚未偵測（SSR / 首次 render），避免 hydration 不一致
export function useWebGL() {
    const [supported, setSupported] = useState<boolean | null>(null)

    useEffect(() => {
        try {
            const canvas = document.createElement("canvas")
            setSupported(!!(canvas.getContext("webgl2") || canvas.getContext("webgl")))
        } catch {
            setSupported(false)
        }
    }, [])

    return supported
}
