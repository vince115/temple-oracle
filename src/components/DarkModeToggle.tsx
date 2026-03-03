// src/components/DarkModeToggle.tsx
"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

export function DarkModeToggle() {
    const [isDark, setIsDark] = useState(false);

    useEffect(() => {
        setIsDark(document.documentElement.classList.contains("dark"));
    }, []);

    const toggleTheme = () => {
        document.documentElement.classList.toggle("dark");
        const nowDark = document.documentElement.classList.contains("dark");
        setIsDark(nowDark);
        localStorage.setItem("theme", nowDark ? "dark" : "light");
    };

    return (
        <button
            onClick={toggleTheme}
            className="p-2 rounded-md transition-colors text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white"
        >
            {isDark ? <Moon size={20} className="text-sky-100" /> :
                <Sun size={20} className="text-yellow-400" />}
        </button>
    );
}