import { useMemo } from "react";
import { MainLayout } from "../layouts/MainLayout";
import { JobCard } from "../Components/jobs/JobCard.jsx";
import { useJobs } from "../hooks/useJobs.js";

export function SavedJobsPage({ onNavigate, savedIds, onToggleSave }) {
    const { data: jobs = [], isLoading, isError, error, refetch } = useJobs();

    const savedJobs = useMemo(
        () => jobs.filter(job => savedIds.includes(job.id)),
        [jobs, savedIds]
    );

    return (
        <MainLayout
            activePage="saved"
            onNavigate={onNavigate}
            savedCount={savedIds.length}
        >
            <section aria-labelledby="saved-page-heading">
                <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <h1 id="saved-page-heading"
                            className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100"
                        >
                            Saved Jobs
                        </h1>
                        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                            Roles you bookmarked in this browser.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={() => onNavigate("jobs")}
                        className="self-start rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 sm:self-auto dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                    >
                        Back to all jobs
                    </button>
                </div>

                <h2 className="sr-only">Bookmarked job listing</h2>

                {isLoading && (
                    <div className="grid gap-4 md:grid-cols-2" aria-busy="true">
                        {[1, 2].map((slot) => (
                            <div
                                key={slot}
                                className="h-48 animate-pulse rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
                            />
                        ))}
                    </div>
                )}

                {isError && (
                    <div role="alert"
                        className="rounded-xl border border-red-200 bg-red-50 p-5 text-sm text-red-800 dark:border-red-900/60  dark:bg-red-950/40 dark:text-red-200"
                    >
                        <p className="font-medium">
                            {error?.message || "Could not load saved jobs right now."}
                        </p>
                        <button
                            type="button"
                            onClick={() => refetch()}
                            className="mt-3 rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-700"
                        >
                            Try again
                        </button>
                    </div>
                )}

                {!isLoading && !isError && savedJobs.length === 0 && (
                    <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-900">
                        <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                            You have not saved any jobs yet.
                        </p>
                        <button
                            type="button"
                            onClick={() => onNavigate("jobs")}
                            className="mt-3 rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
                        >
                            Browse jobs
                        </button>
                    </div>
                )}

                {!isLoading && !isError && savedJobs.length > 0 && (
                    <div className="grid gap-4 md:grid-cols-2">
                        {savedJobs.map(job => (
                            <JobCard key={job.id}
                                job={job}
                                isSaved
                                onToggleSave={onToggleSave}
                                 />
                        ))}
                    </div>
                )}
            </section>
        </MainLayout>
    );
}