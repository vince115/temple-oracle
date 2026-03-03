// src/app/temples/page.tsx
import Link from "next/link"

export default function TemplesPage() {
    return (
        <div className="flex-1 flex items-center justify-center px-6">
            <div className="text-center max-w-3xl w-full">

                {/* Header */}
                <div className="mb-10">
                    <p className="text-base tracking-[0.5em] text-foreground/60">
                        TEMPLE ORACLE
                    </p>

                </div>

                <h1 className="text-xl font-light text-stone-500">
                    選 擇 神 祇
                </h1>

                {/* Taiwan */}
                <div className="mt-10">
                    <p className="text-base tracking-[0.6em] text-rose-700">
                        台 灣
                    </p>

                    <div className="mt-8 flex justify-center gap-16">
                        <Link
                            href="/draw/guanyin"
                            className="text-2xl tracking-[0.35em] hover:text-red-600 transition duration-500"
                        >
                            觀音
                        </Link>

                        <Link
                            href="/draw/chenghuang"
                            className="text-2xl tracking-[0.35em] hover:text-red-600 transition duration-500"
                        >
                            城隍
                        </Link>

                        <Link
                            href="/draw/yuelao"
                            className="text-2xl tracking-[0.35em] hover:text-red-600 transition duration-500"
                        >
                            月老
                        </Link>
                    </div>
                </div>
                <div className="mt-16 w-16 h-px bg-foreground/20 mx-auto" />
                {/* Japan */}
                <div className="mt-20">
                    <p className="text-base tracking-[0.6em] text-rose-700">
                        日 本
                    </p>

                    <div className="mt-8 flex justify-center">
                        <Link
                            href="/draw/sensoji"
                            className="text-2xl tracking-[0.35em] hover:text-red-600 transition duration-500"
                        >
                            淺草觀音
                        </Link>
                    </div>
                </div>

            </div>
        </div>
    )
}