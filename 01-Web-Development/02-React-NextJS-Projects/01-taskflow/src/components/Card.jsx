export function Card({ type, num }) {
    return <>
        <div className="min-w-40 flex-1 space-y-2 border py-2 px-4 bg-white border-slate-200 rounded dark:bg-slate-900 dark:border-slate-800">
            <p>
                {type}</p>
            <p
                className="font-bold text-2xl text-slate-900 dark:text-slate-100 "
            >
                {num}
            </p>
        </div>
    </>
}