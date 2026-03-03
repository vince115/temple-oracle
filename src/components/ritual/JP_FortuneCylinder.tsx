// src/components/ritual/JP_FortuneCylinder.tsx
export default function JP_FortuneCylinder({
    shaking = false,
    className = "",
}: {
    shaking?: boolean
    className?: string
}) {
    return (
        <div className={`${shaking ? "animate-ritualShake" : ""} ${className} flex justify-center items-center`}>
            <svg
                className="w-44 md:w-56"
                viewBox="0 0 200 280"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-label="omikuji cylinder"
            >
                <defs>
                    <linearGradient id="wood_main" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#F3C887" />
                        <stop offset="100%" stopColor="#E6B36A" />
                    </linearGradient>
                    <linearGradient id="wood_side" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#D9A35A" />
                        <stop offset="100%" stopColor="#C48F4A" />
                    </linearGradient>
                    <filter id="softShadow" x="-20%" y="-20%" width="150%" height="150%">
                        <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#000" floodOpacity="0.15" />
                    </filter>
                </defs>

                {/* 1. 筒身主體 (先繪製，使其位於底層) */}
                <g filter="url(#softShadow)">
                    <path d="M50 70 L75 55 L75 245 L50 230 Z" fill="url(#wood_side)" />
                    <path d="M75 55 L125 55 L125 245 L75 245 Z" fill="url(#wood_main)" />
                    <path d="M125 55 L150 70 L150 230 L125 245 Z" fill="url(#wood_side)" />
                    <path d="M50 70 L75 55 L125 55 L150 70 L125 85 L75 85 Z" fill="#D4A363" stroke="#B0864D" strokeWidth="1" />
                    <ellipse cx="100" cy="70" rx="12" ry="6" fill="#3D2B1F" />
                </g>

                {/* 2. 籤棒 (後繪製，使其顯示在筒身之上) */}
                <g className={shaking ? "animate-bounce" : ""}>
                    <rect x="94" y="-20" width="12" height="100" rx="6" fill="#F9E4C5" stroke="#D4B07B" strokeWidth="1" />
                    <rect x="94" y="0" width="12" height="15" rx="2" fill="#E67E22" opacity="0.8" />
                </g>

                {/* 3. 正面文字 (調整 dy 值縮短間距) */}
                <text
                    x="100"
                    y="115"
                    textAnchor="middle"
                    style={{ writingMode: 'vertical-rl' }}
                    className="select-none"
                    fill="#4A3427"
                    fontSize="20"
                    fontWeight="bold"
                    fontFamily="'Noto Serif JP', serif"
                >
                    {/* dy 調整為 24 以縮小字距，避免超出筒身 */}
                    <tspan x="100" dy="0">お</tspan>
                    <tspan x="100" dy="8">み</tspan>
                    <tspan x="100" dy="8">く</tspan>
                    <tspan x="100" dy="8">じ</tspan>
                </text>

                {/* 4. 裝飾線條 */}
                <line x1="75" y1="55" x2="75" y2="245" stroke="#B0864D" strokeWidth="0.5" opacity="0.5" />
                <line x1="125" y1="55" x2="125" y2="245" stroke="#B0864D" strokeWidth="0.5" opacity="0.5" />
            </svg>
        </div>
    )
}