"use client"

import { Canvas, useFrame } from "@react-three/fiber"
import { useMemo, useRef } from "react"
import * as THREE from "three"
import { OUTLINE, setupScene } from "./sceneSetup"

interface Props {
    shaking?: boolean
    drawn?: boolean
}

const STICK_COUNT = 26
const TUBE_HEIGHT = 1.6
const LACQUER = "#d9312c"
const GOLD = "#edba34"
const BAMBOO = "#eac281"

/* 筒身中央的「籤」字標籤 */
function useLabelTexture() {
    return useMemo(() => {
        const size = 256
        const canvas = document.createElement("canvas")
        canvas.width = size
        canvas.height = size
        const ctx = canvas.getContext("2d")!

        ctx.translate(size / 2, size / 2)
        ctx.rotate(Math.PI / 4)
        ctx.fillStyle = "#fde047"
        ctx.strokeStyle = "#a16207"
        ctx.lineWidth = 6
        ctx.fillRect(-70, -70, 140, 140)
        ctx.strokeRect(-70, -70, 140, 140)
        ctx.rotate(-Math.PI / 4)

        ctx.fillStyle = "#991b1b"
        ctx.font = 'bold 96px "Noto Serif TC", "PingFang TC", serif'
        ctx.textAlign = "center"
        ctx.textBaseline = "middle"
        ctx.fillText("籤", 0, 6)

        const texture = new THREE.CanvasTexture(canvas)
        texture.colorSpace = THREE.SRGBColorSpace
        texture.anisotropy = 4
        return texture
    }, [])
}

/* 筒身：用 Lathe 旋轉出有厚度、有底的筒子 */
function useTubeGeometry() {
    return useMemo(() => {
        const points = [
            new THREE.Vector2(0, 0),
            new THREE.Vector2(0.55, 0),
            new THREE.Vector2(0.6, TUBE_HEIGHT),
            new THREE.Vector2(0.54, TUBE_HEIGHT),
            new THREE.Vector2(0.49, 0.08),
            new THREE.Vector2(0, 0.08),
        ]
        return new THREE.LatheGeometry(points, 64)
    }, [])
}

/* 籤枝的初始位置：散落在筒內，略帶傾斜 */
function useSticks() {
    return useMemo(() => {
        const rand = mulberry32(115)
        return Array.from({ length: STICK_COUNT }, (_, i) => {
            // 第 0 支放在中央，作為被抽出的那一支
            const r = i === 0 ? 0 : 0.12 + rand() * 0.3
            const a = rand() * Math.PI * 2
            return {
                x: Math.cos(a) * r,
                z: Math.sin(a) * r,
                y: 0.1 + rand() * 0.25,
                tiltX: i === 0 ? 0 : (rand() - 0.5) * 0.18,
                tiltZ: i === 0 ? 0 : (rand() - 0.5) * 0.18,
                // 中央那支正面朝向鏡頭，抽出時才看得清楚
                yaw: i === 0 ? 0 : rand() * Math.PI,
                phase: rand() * Math.PI * 2,
            }
        })
    }, [])
}

function Cylinder({ shaking, drawn }: Props) {
    const group = useRef<THREE.Group>(null)
    const stickRefs = useRef<(THREE.Group | null)[]>([])
    const rise = useRef(0)

    const tube = useTubeGeometry()
    const label = useLabelTexture()
    const sticks = useSticks()

    useFrame((state, delta) => {
        const g = group.current
        if (!g) return
        const t = state.clock.elapsedTime

        if (shaking) {
            // 傾斜筒身前後搖動，像實際求籤時的動作
            g.rotation.x = -0.32 + Math.sin(t * 22) * 0.08
            g.rotation.z = Math.sin(t * 15) * 0.05
            g.position.y = Math.abs(Math.sin(t * 22)) * 0.04
        } else {
            g.rotation.x = THREE.MathUtils.damp(g.rotation.x, 0, 6, delta)
            g.rotation.z = THREE.MathUtils.damp(g.rotation.z, 0, 6, delta)
            g.position.y = THREE.MathUtils.damp(g.position.y, 0, 6, delta)
        }
        // 平時緩慢轉動，讓人感覺到它是立體的
        g.rotation.y = Math.sin(t * 0.5) * 0.35

        rise.current = THREE.MathUtils.damp(rise.current, drawn ? 1 : 0, 3, delta)

        stickRefs.current.forEach((s, i) => {
            if (!s) return
            const base = sticks[i]
            const jitter = shaking ? Math.sin(t * 30 + base.phase) * 0.04 : 0
            const lift = i === 0 ? rise.current * 0.7 : 0
            s.position.y = base.y + jitter + lift
        })
    })

    return (
        <group ref={group}>
            <mesh geometry={tube} castShadow receiveShadow>
                <meshStandardMaterial color={LACQUER} roughness={0.55} />
            </mesh>
            {/* 細描邊：放大一點的背面網格 */}
            <mesh geometry={tube} scale={[1.027, 1.007, 1.027]} position={[0, -0.006, 0]}>
                <meshBasicMaterial color={OUTLINE} side={THREE.BackSide} />
            </mesh>

            {/* 金色邊框 */}
            <mesh position={[0, TUBE_HEIGHT, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.57, 0.035, 16, 64]} />
                <meshStandardMaterial color={GOLD} roughness={0.4} metalness={0.3} />
            </mesh>
            <mesh position={[0, 1.38, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.595, 0.015, 12, 64]} />
                <meshStandardMaterial color={GOLD} roughness={0.4} metalness={0.3} />
            </mesh>
            <mesh position={[0, 0.12, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.56, 0.025, 12, 64]} />
                <meshStandardMaterial color={GOLD} roughness={0.4} metalness={0.3} />
            </mesh>

            {/* 「籤」字標籤，貼在筒身正面 */}
            <mesh position={[0, 0.75, 0]}>
                <cylinderGeometry args={[0.588, 0.578, 0.62, 32, 1, true, -0.5, 1]} />
                <meshBasicMaterial map={label} transparent depthWrite={false} />
            </mesh>

            {/* 籤枝 */}
            {sticks.map((s, i) => (
                <group
                    key={i}
                    ref={(el) => {
                        stickRefs.current[i] = el
                    }}
                    position={[s.x, s.y, s.z]}
                    rotation={[s.tiltX, s.yaw, s.tiltZ]}
                >
                    <mesh position={[0, 0.95, 0]} castShadow>
                        <boxGeometry args={[0.05, 1.9, 0.014]} />
                        <meshStandardMaterial color={BAMBOO} roughness={0.7} />
                    </mesh>
                    <mesh position={[0, 1.83, 0]}>
                        <boxGeometry args={[0.052, 0.14, 0.016]} />
                        <meshStandardMaterial color={LACQUER} roughness={0.6} />
                    </mesh>
                </group>
            ))}
        </group>
    )
}

export default function FortuneCylinder3D({ shaking = false, drawn = false }: Props) {
    return (
        <div className="w-56 h-80">
            <Canvas
                shadows
                dpr={[1, 2]}
                gl={{ alpha: true, antialias: true }}
                camera={{ position: [0, 1.8, 4.6], fov: 38 }}
                onCreated={(state) => {
                    state.camera.lookAt(0, 1.3, 0)
                    setupScene(state)
                }}
            >
                <ambientLight intensity={0.95} />
                <directionalLight position={[1.5, 6, 3]} intensity={1.6} castShadow shadow-mapSize={[1024, 1024]} />
                

                <Cylinder shaking={shaking} drawn={drawn} />

                <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
                    <planeGeometry args={[6, 6]} />
                    <shadowMaterial opacity={0.12} />
                </mesh>
            </Canvas>
        </div>
    )
}

/* 固定種子的亂數，讓每次載入的籤枝排列一致 */
function mulberry32(seed: number) {
    return () => {
        seed |= 0
        seed = (seed + 0x6d2b79f5) | 0
        let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296
    }
}
