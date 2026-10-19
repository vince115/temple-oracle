"use client"

import dynamic from "next/dynamic"
import FortuneCylinder from "../FortuneCylinder"
import JiaobeiPhysics from "../JiaobeiPhysics"
import JP_FortuneCylinder from "../JP_FortuneCylinder"
import { useWebGL } from "./useWebGL"

type JiaobeiResult = "sheng" | "yin" | "laugh" | null

// three.js 只在瀏覽器載入，並拆成獨立的 chunk
const FortuneCylinder3D = dynamic(() => import("./FortuneCylinder3D"), {
    ssr: false,
    loading: () => <div className="w-56 h-80" />,
})
const OmikujiBox3D = dynamic(() => import("./OmikujiBox3D"), {
    ssr: false,
    loading: () => <div className="w-56 h-80 mx-auto" />,
})
const Jiaobei3D = dynamic(() => import("./Jiaobei3D"), {
    ssr: false,
    loading: () => <div className="w-full max-w-md h-56 mx-auto" />,
})

export function FortuneCylinderView({ shaking = false, drawn = false }: { shaking?: boolean; drawn?: boolean }) {
    const webgl = useWebGL()
    if (webgl === null) return <div className="w-56 h-80" />
    if (!webgl) {
        return drawn ? <div className="w-4 h-40 bg-amber-700 mx-auto animate-rise rounded-sm" /> : <FortuneCylinder shaking={shaking} />
    }
    return <FortuneCylinder3D shaking={shaking} drawn={drawn} />
}

export function JiaobeiView({ result, isSpinning }: { result: JiaobeiResult; isSpinning: boolean }) {
    const webgl = useWebGL()
    if (webgl === null) return <div className="w-full max-w-md h-56 mx-auto" />
    if (!webgl) return <JiaobeiPhysics result={result} isSpinning={isSpinning} />
    return <Jiaobei3D result={result} isSpinning={isSpinning} />
}

export function OmikujiBoxView({ shaking = false }: { shaking?: boolean }) {
    const webgl = useWebGL()
    if (webgl === null) return <div className="w-56 h-80 mx-auto" />
    if (!webgl) return <JP_FortuneCylinder shaking={shaking} />
    return <OmikujiBox3D shaking={shaking} />
}
