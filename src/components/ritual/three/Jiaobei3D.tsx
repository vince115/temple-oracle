"use client"

import { Canvas, useFrame } from "@react-three/fiber"
import { useMemo, useRef } from "react"
import * as THREE from "three"
import { OUTLINE, setupScene } from "./sceneSetup"

type JiaobeiResult = "sheng" | "yin" | "laugh" | null
type Side = "up" | "down" // up = 平面朝上，down = 凸面朝上

interface Props {
    result: JiaobeiResult
    isSpinning: boolean
}

const FLIGHT = 1.2 // 與 RitualController 擲筊的 setTimeout 相同
const SETTLE = 0.6
const THICKNESS = 0.24

/* 筊杯：半顆壓扁的球（凸面）加上平面，再彎成新月形 */
function useBlockGeometries() {
    return useMemo(() => {
        const dome = new THREE.SphereGeometry(1, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2)
        const flat = new THREE.CircleGeometry(1, 48)
        flat.rotateX(Math.PI / 2) // 法線朝 -y，當作平面那一側

        for (const geo of [dome, flat]) {
            const pos = geo.attributes.position
            for (let i = 0; i < pos.count; i++) {
                const x = pos.getX(i) * 0.95
                const y = pos.getY(i) * THICKNESS
                // 越往兩端越窄、並往後彎，形成新月
                const z = pos.getZ(i) * 0.36 * (1 - 0.25 * x * x) - 0.38 * x * x
                pos.setXYZ(i, x, y, z)
            }
            geo.computeVertexNormals()
        }
        return { dome, flat }
    }, [])
}

function sidesFor(result: JiaobeiResult): [Side, Side] {
    if (result === "laugh") return ["up", "up"]
    if (result === "yin") return ["down", "down"]
    return ["down", "up"] // 聖筊：一平一凸
}

/* 找出最接近目前角度、且等價於目標角度的值，避免落地時多轉好幾圈 */
function nearestAngle(current: number, target: number) {
    const turn = Math.PI * 2
    return target + turn * Math.round((current - target) / turn)
}

const easeOutBack = (t: number) => {
    const c1 = 1.4
    const c3 = c1 + 1
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2)
}

interface BlockProps {
    index: 0 | 1
    side: Side | null
    isSpinning: boolean
}

function Block({ index, side, isSpinning }: BlockProps) {
    const ref = useRef<THREE.Group>(null)
    const { dome, flat } = useBlockGeometries()
    const dir = index === 0 ? -1 : 1

    const anim = useRef({
        phase: "idle" as "idle" | "air" | "settle",
        start: 0,
        from: { pos: new THREE.Vector3(), rot: new THREE.Euler() },
        to: { pos: new THREE.Vector3(), rot: new THREE.Euler() },
    })

    useFrame((state) => {
        const g = ref.current
        if (!g) return
        const a = anim.current
        const now = state.clock.elapsedTime

        // 狀態切換
        if (isSpinning && a.phase !== "air") {
            a.phase = "air"
            a.start = now
            a.from.pos.copy(g.position)
            a.from.rot.copy(g.rotation)
        } else if (!isSpinning && side && a.phase === "air") {
            a.phase = "settle"
            a.start = now
            a.from.pos.copy(g.position)
            a.from.rot.copy(g.rotation)
            const targetX = side === "up" ? Math.PI : 0
            a.to.pos.set(dir * (1.0 + Math.random() * 0.2), side === "up" ? THICKNESS : 0, (Math.random() - 0.5) * 0.5)
            a.to.rot.set(
                nearestAngle(g.rotation.x, targetX),
                dir * (0.3 + Math.random() * 0.5) + (Math.random() - 0.5) * 0.4,
                nearestAngle(g.rotation.z, 0),
            )
        } else if (!isSpinning && !side && a.phase !== "idle") {
            a.phase = "idle"
        }

        if (a.phase === "idle") {
            // 尚未擲筊：兩片交叉平放
            g.position.set(dir * 1.0, 0, 0)
            g.rotation.set(0, dir * 0.45, 0)
            return
        }

        const e = now - a.start

        if (a.phase === "air") {
            const p = Math.min(e / FLIGHT, 1)
            g.position.x = THREE.MathUtils.lerp(a.from.pos.x, dir * 0.6, p)
            g.position.y = a.from.pos.y + 1.2 * 4 * p * (1 - p) + 0.15
            g.position.z = THREE.MathUtils.lerp(a.from.pos.z, 0, p)
            g.rotation.x = a.from.rot.x + e * (11 + index * 2)
            g.rotation.y = a.from.rot.y + e * 2 * dir
            g.rotation.z = a.from.rot.z + e * 5 * dir
            return
        }

        // settle：落地並輕微彈一下
        const p = Math.min(e / SETTLE, 1)
        const k = easeOutBack(p)
        g.position.lerpVectors(a.from.pos, a.to.pos, p)
        g.position.y = THREE.MathUtils.lerp(a.from.pos.y, a.to.pos.y, Math.min(p * 1.6, 1)) + Math.sin(p * Math.PI) * 0.12 * (1 - p)
        g.rotation.x = THREE.MathUtils.lerp(a.from.rot.x, a.to.rot.x, k)
        g.rotation.y = THREE.MathUtils.lerp(a.from.rot.y, a.to.rot.y, p)
        g.rotation.z = THREE.MathUtils.lerp(a.from.rot.z, a.to.rot.z, k)
    })

    return (
        <group ref={ref}>
            {/* 凸面：深紅 */}
            <mesh geometry={dome} castShadow>
                <meshStandardMaterial color="#c02b28" roughness={0.5} />
            </mesh>
            {/* 平面：亮橘紅，方便一眼分辨正反 */}
            <mesh geometry={flat} castShadow>
                <meshStandardMaterial color="#f97759" roughness={0.65} />
            </mesh>
            {/* 細描邊 */}
            <group scale={1.042}>
                <mesh geometry={dome}>
                    <meshBasicMaterial color={OUTLINE} side={THREE.BackSide} />
                </mesh>
                <mesh geometry={flat}>
                    <meshBasicMaterial color={OUTLINE} side={THREE.BackSide} />
                </mesh>
            </group>
        </group>
    )
}

export default function Jiaobei3D({ result, isSpinning }: Props) {
    const [left, right] = result ? sidesFor(result) : [null, null]

    return (
        <div className="w-full max-w-md h-56 mx-auto">
            <Canvas
                shadows
                dpr={[1, 2]}
                gl={{ alpha: true, antialias: true }}
                camera={{ position: [0, 4, 4.2], fov: 40 }}
                onCreated={(state) => {
                    state.camera.lookAt(0, 0.5, 0)
                    setupScene(state)
                }}
            >
                <ambientLight intensity={0.95} />
                <directionalLight position={[2, 6, 3]} intensity={1.6} castShadow shadow-mapSize={[1024, 1024]} />
                

                <Block index={0} side={left} isSpinning={isSpinning} />
                <Block index={1} side={right} isSpinning={isSpinning} />

                <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -THICKNESS * 0.02, 0]} receiveShadow>
                    <planeGeometry args={[8, 8]} />
                    <shadowMaterial opacity={0.14} />
                </mesh>
            </Canvas>
        </div>
    )
}
