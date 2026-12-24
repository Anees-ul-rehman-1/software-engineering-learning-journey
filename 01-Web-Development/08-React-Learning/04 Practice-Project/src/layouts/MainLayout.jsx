import { useTheme } from '../hooks/useTheme.js';

const NAV_ITEMS = [
    { id: "jobs", label: "All Jobs" },
    { id: "saved", label: "Saved Jobs" },
];

export function MainLayout({ activePage, onNavigate, savedCount, sidebar, children }) {
    const { isDark, toggleTheme } = useTheme();

    return (
        <div className='min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100'>
            <header className='sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-900/90'>
                <div className='mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8'>
                    <button
                        type='button'
                        onClick={() => onNavigate("jobs")}
                        className='flex items-center gap-2.5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-md'>
                        <span className='inline-flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-sm font-bold text-white'>
                            DJ
                        </span>
                        <span className='text-lg font-bold tracking-tight'>DevJobs</span>
                    </button>

                    <nav aria-label='Primary navigation' className='flex items-center gap-1 sm:gap-2'>
                        {NAV_ITEMS.map(item => {
                            const isActive = activePage === item.id;
                            return (
                                <button
                                    key={item.id}
                                    type='button'
                                    aria-current={isActive ? "page" : undefined}
                                    onClick={() => onNavigate(item.id)}
                                    className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${isActive
                                        ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300'
                                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                                        }`}
                                >
                                    <span>{item.label}</span>
                                    {item.id === 'saved' && (
                                        <span className=' inline-flex min-w-5 items-center justify-center rounded-full bg-indigo-600 px-1.5 text-xs font-semibold text-white'>
                                            {savedCount}</span>
                                    )}
                                </button>
                            );
                        })}

                        <button
                            type='button'
                            onClick={toggleTheme}
                            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                            className='ml-1 inline-flex items-center rounded-lg border-dashed border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800'
                        >
                            {isDark ? 'Light' : 'Dark'}
                        </button>
                    </nav>
                </div>
            </header>

            <div className='mx-auto w-full max-w-7xl flex-1 px-4 sm:px-6 lg:px-8'>
                <div className={sidebar ? 'grid gap-8 lg:grid-cols-4' : ""}>
                    {sidebar && (
                        <aside aria-label='Job filters' className='lg:sticky lg:col-span-1 lg:top-24 lg:self-start'>
                            {sidebar}
                        </aside>
                    )}

                    <main id='men-content' className={sidebar ? 'min-w-0 lg:col-span-3' : `min-w-0 `}>
                        {children}
                    </main>
                </div>
            </div>

            <footer className='border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'>
                <div className='mx-auto flex max-w-7xl flex-col gap-1 px-4 py-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8 dark:text-slate-400'>
                    <p>DevJobs Board</p>
                    <p>Built with React, Tailwind CSS, and TenStack Query</p>
                </div>
            </footer>
        </div>
    )
}