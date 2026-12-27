import { Link } from "react-router-dom";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "../hooks/useTheme.js";
import { supabase } from "../lib/supabase.js";

export function NavBar() {
    const { isDark, toggleTheme } = useTheme();

    async function handleSignOut() {
        const { error } = await supabase.auth.signOut();
        if (error) console.error("Sign out failed:", error.message);
    }

    return (
        <>
            <header >
                <div className="px-[clamp(1rem,3vw,3rem)] py-3 flex gap-1">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>

                <div className="flex items-center justify-between bg-white border border-slate-200 px-[clamp(1rem,6vw,5rem)] py-2 dark:text-slate-100 dark:border-slate-800 dark:bg-slate-900">
                    <Link to="/" className="flex items-center ">
                        <img src="/taskFlow.webp" alt="Task Flow" width="40" height="40" />
                        <span className="font-bold">TaskFlow</span>
                    </Link>

                    <div className="space-x-3">
                        <button
                            onClick={handleSignOut}
                            type="button"
                            aria-label="Sign out"
                            className="inline-flex py-1.5 px-4 cursor-pointer items-center justify-center rounded-lg bg-blue-500 text-white transition-colors duration-200 hover:bg-blue-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 active:scale-95"
                        >
                            Sign out
                        </button>
                        <button
                            type="button"
                            onClick={toggleTheme}
                            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                            className="group inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors duration-200 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none foucs-visible:ring-2 focus-visible:ring-slate-400 active:scale-95 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-amber-300"
                        >
                            {isDark ?
                                <Sun className="h-4 w-4 transition-all duration-300 group-hover:rotate-45 group-hover:fill-amber-300/25 group-hover:text-amber-300" />
                                : <Moon className="h-4 w-4 transition-all duration-300 group-hover:rotate-30 group-hover:fill-current" />}
                        </button>
                    </div>
                </div>
            </header>
        </>
    )
}