import { Link } from "react-router-dom";
import { NavBar } from "../components/Navbar";

export function MainLayout({ children }) {

    return (<>
        <NavBar />
        <main className="flex flex-1 flex-col items-center gap-3 mb-8">
            {children}
        </main>
        <footer className="flex flex-col items-center justify-between gap-1 px-[clamp(1rem,6vw,5rem)] py-6 text-sm text-slate-500 sm:flex-row dark:text-slate-400 border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
            <Link to="/" className="flex items-center">
                <img src="/taskFlow.webp" alt="Task Flow" width="30" height="30" />
                <span className="text-slate-900 dark:text-slate-100 font-bold">TaskFlow</span>
            </Link>
            <p className="text-center">Built with React, Tailwind CSS, and TanStack Query</p>
        </footer>
    </>
    )
}