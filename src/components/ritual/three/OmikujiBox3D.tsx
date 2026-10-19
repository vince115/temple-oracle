"use client"

import { Canvas, useFrame } from "@react-three/fiber"
import { useMemo, useRef } from "react"
import * as THREE from "three"
import { OUTLINE, setupScene } from "./sceneSetup"

interface Props {
    shaking?: boolean
}

const RADIUS = 0.55
const HEIGHT = 2
const WOOD = "#f3c98a"
const WOOD_TOP = "#dfab68"
const STICK = "#f6e2c2"

/* 正面直書「おみくじ」 */
function useLabelTexture() {
    return useMemo(() => {
        const w = 128
        const h = 384
        const canvas = document.createElement("canvas")
        canvas.width = w
        canvas.height = h
        const ctx = canvas.getContext("2d")!
        ctx.fillStyle = "#4a3427"
        ctx.font = 'bold 76px "Noto Serif JP", "Hiragino Mincho ProN", serif'
        ctx.textAlign = "center"
        ctx.textBaseline = "middle"
        ;["お", "み", "く", "じ"].forEach((ch, i) => ctx.fillText(ch, w / 2, 52 + i * 92))
        const texture = new THREE.CanvasTexture(canvas)
        texture.colorSpace = THREE.SRGBColorSpace
        texture.anisotropy = 4
        return texture
    }, [])
}

function Box({ shaking }: Props) {
    const group = useRef<THREE.Group>(null)
    const stick = useRef<THREE.Group>(null)
    const start = useRef<number | null>(null)
    const label = useLabelTexture()

    // 六角柱：thetaStart 讓其中一個平面正對鏡頭
    const body = useMemo(() => new THREE.CylinderGeometry(RADIUS, RADIUS, HEIGHT, 6, 1, false, -Math.PI / 6), [])

    useFrame((state, delta) => {
        const g = group.current
        const s = stick.current
        if (!g || !s) return
        const t = state.clock.elapsedTime

        if (!shaking) {
            start.current = null
            g.rotation.z = THREE.MathUtils.damp(g.rotation.z, 0, 5, delta)
            g.rotation.y = Math.sin(t * 0.5) * 0.4
            s.position.y = THREE.MathUtils.damp(s.position.y, 0, 5, delta)
            return
        }

        if (start.current === null) start.current = t
        const e = t - start.current

        // 0–0.5s 把箱子倒過來，0.5–1.7s 上下搖，1.7–2.4s 籤從小孔滑出
        const tilt = Math.min(e / 0.5, 1)
        const shake = e > 0.5 && e < 1.7 ? Math.sin(e * 24) * 0.12 : 0
        g.rotation.z = THREE.MathUtils.lerp(0, Math.PI * 0.8, easeInOut(tilt)) + shake
        g.rotation.y = THREE.MathUtils.damp(g.rotation.y, 0, 5, delta)
        g.position.y = shake * 0.3

        const out = THREE.MathUtils.clamp((e - 1.7) / 0.7, 0, 1)
        s.position.y = easeInOut(out) * 0.55
    })

    const faceZ = RADIUS * Math.cos(Math.PI / 6) + 0.003

    return (
        <group position={[0, HEIGHT / 2 + 0.55, 0]}>
            <group ref={group}>
                <mesh geometry={body} castShadow>
                    <meshStandardMaterial color={WOOD} roughness={0.75} flatShading />
                </mesh>
                <mesh geometry={body} scale={[1.04, 1.014, 1.04]}>
                    <meshBasicMaterial color={OUTLINE} side={THREE.BackSide} />
                </mesh>

                {/* 頂面與取籤小孔 */}
                <mesh position={[0, HEIGHT / 2 + 0.002, 0]} rotation={[-Math.PI / 2, 0, Math.PI / 6]}>
                    <circleGeometry args={[RADIUS, 6]} />
                    <meshStandardMaterial color={WOOD_TOP} roughness={0.75} />
                </mesh>
                <mesh position={[0, HEIGHT / 2 + 0.004, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                    <circleGeometry args={[0.09, 24]} />
                    <meshBasicMaterial color="#3d2b1f" />
                </mesh>

                {/* 正面文字 */}
                <mesh position={[0, 0.1, faceZ]}>
                    <planeGeometry args={[0.36, 1.08]} />
                    <meshBasicMaterial map={label} transparent depthWrite={false} />
                </mesh>

                {/* 籤枝：平時藏在箱內，搖完從小孔滑出 */}
                <group ref={stick}>
                    <mesh position={[0, HEIGHT / 2 - 0.3, 0]}>
                        <boxGeometry args={[0.08, 0.7, 0.03]} />
                        <meshStandardMaterial color={STICK} roughness={0.7} />
                    </mesh>
                    <mesh position={[0, HEIGHT / 2 + 0.02, 0]}>
                        <boxGeometry args={[0.082, 0.08, 0.032]} />
                        <meshStandardMaterial color="#d9312c" roughness={0.6} />
                    </mesh>
                </group>
            </group>
        </group>
    )
}

export default function OmikujiBox3D({ shaking = false }: Props) {
    return (
        <div className="w-56 h-80 mx-auto">
            <Canvas
                shadows
                dpr={[1, 2]}
                gl={{ alpha: true, antialias: true }}
                camera={{ position: [0, 1.9, 5.4], fov: 38 }}
                onCreated={(state) => {
                    state.camera.lookAt(0, 1.45, 0)
                    setupScene(state)
                }}
            >
                <ambientLight intensity={1.05} />
                <directionalLight position={[1.5, 6, 3]} intensity={1.6} castShadow shadow-mapSize={[1024, 1024]} />

                <Box shaking={shaking} />

                <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
                    <planeGeometry args={[6, 6]} />
                    <shadowMaterial opacity={0.12} />
                </mesh>
            </Canvas>
        </div>
    )
}

function easeInOut(t: number) {
    return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2
}
