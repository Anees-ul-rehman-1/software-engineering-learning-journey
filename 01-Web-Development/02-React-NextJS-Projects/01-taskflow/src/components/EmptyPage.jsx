export function EmptyPage({ title, description, action }) {
    return (
        <>
            <section>
                <h1
                    className="text-base font-semibold text-slate-900 dark:text-slate-200"
                >
                    {title}
                </h1>

                {description && (
                    <p
                        className="max-w-sm text-sm text-slate-500 dark:text-slate-400"
                    >
                        {description}
                    </p>
                )}

                {action && <div className="mt-1">{action}</div>}
            </section>
        </>
    )
}