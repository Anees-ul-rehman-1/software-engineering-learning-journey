const WORK_MODES = [
    { value: "all", label: "All Modes" },
    { value: "Remote", label: "Remote" },
    { value: "Hybrid", label: "Hybrid" },
    { value: "On-site", label: "On-site" },
];

export function JobFilters({ search, onSearchCange, workMode, onWorkModeChange, totalCount, onReset }) {
    const hasActiveFilters = search.trim() !== "" || workMode !== "all";

    return (
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-4 flex items-center justify-between">
                <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    Filters
                </h2>
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {totalCount} {totalCount === 1 ? "job" : "jobs"}
                </span>
            </div>

            <div className="space-y-5">
                <div>
                    <label
                        htmlFor="job-search"
                        className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300"
                    >Search role or skill</label>
                    <input
                        type="search"
                        id="job-search"
                        value={search}
                        onChange={(e) => onSearchCange(e.target.value)}
                        placeholder="e.g. React, Frontend. . ."
                        className="w-full rouonded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500"
                    />
                </div>

                <fieldset>
                    <legend className="mb-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                        Work mode
                    </legend>
                    <div className="grid grid-cols-2 gap-2">
                        {WORK_MODES.map(mode => {
                            const isSelected = workMode === mode.value;

                            return (
                                <button
                                    key={mode.value}
                                    type="button"
                                    aria-pressed={isSelected}
                                    onClick={() => onWorkModeChange(mode.value)}
                                    className={`rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${isSelected ? "border-indigo-600 bg-indigo-600 text-white" : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"}`}>
                                    {mode.label}
                                </button>
                            );
                        })}
                    </div>
                </fieldset>

                {hasActiveFilters && (
                    <button
                        type="button"
                        onClick={onReset}
                        className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:text-slate-300  dark:hover:bg-slate-800 dark:hover:text-white">
                        Clear filters
                    </button>
                )}
            </div>
        </div>
    );
}