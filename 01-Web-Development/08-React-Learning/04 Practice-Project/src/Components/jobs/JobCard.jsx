export function JobCard({ job, isSaved, onToggleSave }) {
    return (
        <article className="flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition-shadow hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
            <div>
                <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                        <h3 className="text-lg font-semibold leading-snug text-slate-900 dark:text-slate-100">
                            {job.title}
                        </h3>
                        <p className="mt-0.5 text-sm font-medium text-indigo-600 dark:text-indigo-400">
                            {job.company}
                        </p>
                    </div>

                    <button
                        type="button"
                        aria-pressed={isSaved}
                        aria-label={isSaved ? `Remove ${job.title} from saved jobs` : `Save ${job.title}`}
                        onClick={() => onToggleSave(job.id)}
                        className={`shrink-0 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${isSaved ? 'border-indigo-600 bg-indigo-600 text-white hover:bg-indigo-700' : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'}`}>
                        {isSaved ? "Saved" : "Save"}
                    </button>
                </div>

                <dl className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600 dark:text-slate-400">

                    <div className="flex items-center gap-1">
                        <dt className="sr-only">Location</dt>
                        <dd>{job.location}</dd>
                    </div>

                    <div className="flex items-center gap-1">
                        <dt className="sr-only">Work mode</dt>
                        <dd>{job.workMode}</dd>
                    </div>

                    <div className="flex items-center gap-1">
                        <dt className="sr-only">Salary</dt>
                        <dd className="font-medium text-slate-800 dark:text-slate-200">
                            {job.salary}
                        </dd>
                    </div>
                </dl>

                <ul aria-label="Requird skills"
                    className="mt-4 flex flex-wrap gap-1.5">
                    {job.tags.map(tag => (
                        <li
                            key={tag}
                            className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                            {tag}
                        </li>
                    ))}
                </ul>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                <span>Posted {job.postedAt}</span>
                <span>{job.type}</span>
            </div>
        </article >
    )
}