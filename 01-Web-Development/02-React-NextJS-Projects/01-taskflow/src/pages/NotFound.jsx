import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export function NotFound() {
    return (<>
        <section
            aria-labelledby="not-found-title"
            className="flex flex-1 items-center justify-center px-4 py-12"
        >
            <div className="flex flex-col text-slate-500 w-[min(90%,450px)] border border-slate-200 bg-white gap-4 items-center justify-center p-8 rounded-2xl shadow-2xl dark:shadow-slate-900 dark:text-slate-400 dark:border-slate-800 dark:bg-slate-900">
                <span
                    aria-hidden="true"
                    className="font-bold text-2xl text-blue-500 bg-blue-50 px-3 py-1 rounded-lg dark:bg-blue-950/60 dark:text-blue-400">
                    404
                </span>

                <div className="flex flex-col items-center justify-center gap-2">
                    <h1
                        id="not-found-title"
                        className="text-xl font-semibold text-slate-900 dark:text-slate-100">Page not found</h1>
                    <p className="text-center">The page or task you are looking for does not exist, or has been moved to another URL. Please check the address or return to your workspace.</p>
                </div>

                <Link
                    to="/"
                    className="group inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-xs transition-all duration-150 hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 active:scale-[0.98] dark:focus-visible:ring-offset-slate-900"
                >
                    <ArrowLeft className="h-4 w-4 transition-transform duration-150 group-hover:-translate-x-1.5" />
                    Back to Dashboard
                </Link>
            </div>
        </section>
    </>)
}