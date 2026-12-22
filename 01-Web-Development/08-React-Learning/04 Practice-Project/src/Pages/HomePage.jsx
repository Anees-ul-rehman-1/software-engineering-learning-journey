import { useMemo, useState } from "react";
import { MainLayout } from "../layouts/MainLayout.jsx";
import { JobFilters } from "../Components/jobs/JobFilters.jsx";
import { JobCard } from "../Components/jobs/JobCard.jsx";
import { useJobs } from "../hooks/useJobs.js";

export function HomePage({ onNavigate, savedIds, onToggleSave }) {
    const [search, setSearch] = useState("");
    const [workMode, setWorkMode] = useState("all");

    const { data: jobs = [], isLoading, isError, error, refetch } = useJobs();

    const filteredJobs = useMemo(() => {
        const query = search.trim().toLowerCase();

        return jobs.filter((job) => {
            const matchesMode = workMode === "all" || job.workMode === workMode;
            if (!matchesMode) return false;
            if (!query) return true;

            return (
                job.title.toLowerCase().includes(query) ||
                job.company.toLowerCase().includes(query) ||
                job.tags.some(tag => tag.toLowerCase().includes(query))
            );
        });
    }, [jobs, search, workMode]);

    function handleResetFilters() {
        setSearch("");
        setWorkMode("all");
    }

    const sidebar = (
        <JobFilters
            search={search}
            onSearchCange={setSearch}
            workMode={workMode}
            onWorkModeChange={setWorkMode}
            totalCount={filteredJobs.length}
            onReset={handleResetFilters} />
    );

    return (
        <MainLayout
            activePage="jobs"
            onNavigate={onNavigate}
            savedCount={savedIds.length}
            sidebar={sidebar}>
            <section aria-labelledby="jobs-page-heading">
                <div className="mb-6">
                    <h1
                        id="jobs-page-heading"
                        className="text-2xl font-bold tracking-tight text-scale-900 sm:text-3xl dark:text-slate-100">
                        Developer Jobs
                    </h1>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                        Browse open frontend, backend, and full-stack roles.
                    </p>
                </div>

                <h2 className="sr-only">Matching job listings</h2>

                {isLoading && (
                    <div className="grid gap-4 md:grid-cols-2" aria-busy="true">
                        {[1, 2, 3, 4].map(slot => (
                            <div
                                key={slot}
                                className="h-48 animate-pulse rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900" />
                        ))}
                    </div>
                )}

                {isError && (
                    <div role="alert"
                        className="rounded-xl border border-red-200 bg-red-50 p-5 text-sm text-red-800 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-200">
                        <p className="font-medium">{error?.message || "Could not load jobs right now."}</p>
                        <button
                            type="button"
                            onClick={() => refetch()}
                            className="mt-3 rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-700">
                            Try again
                        </button>
                    </div>
                )}

                {!isLoading && !isError && filteredJobs.length === 0 && (
                    <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-900">
                        <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                            No jobs match your current filters.
                        </p>
                        <button
                            type="button"
                            onClick={handleResetFilters}
                            className="mt-3 rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-indigo-700">
                            Reset filters
                        </button>
                    </div>
                )}

                {!isLoading && !isError && filteredJobs.length > 0 && (
                    <div className="grid gap-4 md:grid-cols-2">
                        {filteredJobs.map(job => (
                            <JobCard
                                key={job.id}
                                job={job}
                                isSaved={savedIds.includes(job.id)}
                                onToggleSave={onToggleSave} />
                        ))}
                    </div>
                )}
            </section>
        </MainLayout>
    )
}