import * as THREE from "three"

// 半卡通風格：不做寫實的色調映射，顏色保持明亮乾淨
export function setupScene({ gl }: { gl: THREE.WebGLRenderer }) {
    gl.toneMapping = THREE.NoToneMapping
}

export const OUTLINE = "#5a1c16"
