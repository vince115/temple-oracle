// src/components/ritual/FortuneCylinder.tsx

export default function FortuneCylinder({
    shaking = false,
}: {
    shaking?: boolean
}) {
    return (
        <div className={shaking ? "animate-shake" : ""}>
            <svg
                className="w-48 h-72"
                viewBox="0 0 120 220" // 增加 viewBox 高度以容納上方的籤
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                {/* 1. 籤條群組 (放在筒身後方層級) */}
                <g transform="translate(0, 10)">
                    {/* 左側籤 - 稍微傾斜 */}
                    <g transform="rotate(-8, 45, 80)">
                        <rect x="40" y="20" width="10" height="80" rx="2" fill="#FACC15" stroke="#EAB308" strokeWidth="1" />
                        <circle cx="45" cy="28" r="1.5" fill="#065F46" /> {/* 籤頭小孔 */}
                    </g>

                    {/* 中間主籤 - 最高 */}
                    <g transform="translate(55, 5)">
                        <rect x="0" y="10" width="12" height="90" rx="2" fill="#FACC15" stroke="#EAB308" strokeWidth="1" />
                        <circle cx="6" cy="18" r="1.5" fill="#065F46" />
                    </g>

                    {/* 右側籤 - 稍微傾斜 */}
                    <g transform="rotate(10, 75, 80)">
                        <rect x="70" y="25" width="10" height="75" rx="2" fill="#FACC15" stroke="#EAB308" strokeWidth="1" />
                        <circle cx="75" cy="33" r="1.5" fill="#065F46" />
                    </g>
                </g>

                {/* 2. 筒身主體 (y軸從 90 開始，確保籤條在上方露出) */}
                {/* 筒身陰影/底座 */}
                <ellipse cx="60" cy="190" rx="42" ry="10" fill="#7F1D1D" opacity="0.2" />

                {/* 紅色筒身 */}
                <path d="M20 100 Q60 85 100 100 L100 180 Q60 195 20 180 Z" fill="#DC2626" />

                {/* 筒口邊緣 (增加立體環狀感) */}
                <ellipse cx="60" cy="100" rx="40" ry="12" fill="#B91C1C" stroke="#FACC15" strokeWidth="2" />

                {/* 3. 裝飾與文字 */}
                {/* 中央菱形標籤 */}
                <rect x="42" y="115" width="36" height="36" fill="#FDE047" transform="rotate(45, 60, 133)" stroke="#EAB308" strokeWidth="1" />

                <text
                    x="60"
                    y="140"
                    textAnchor="middle"
                    fontSize="18"
                    fontWeight="bold"
                    fill="#991B1B"
                    style={{ fontFamily: 'Noto Sans TC, serif' }}
                >
                    籤
                </text>

                {/* 筒身下方的金線裝飾 */}
                <path d="M22 170 Q60 182 98 170" stroke="#FACC15" strokeWidth="2" fill="none" />
            </svg>
        </div>
    )
}