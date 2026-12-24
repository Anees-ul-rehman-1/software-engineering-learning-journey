import { Link } from "react-router-dom";

export function TasksList({ tasks, onDelete, handleToggle }) {
    return (
        <ul className="space-y-2 w-full">
            {tasks.map(task => (
                <li
                    key={task.id}
                    className="flex items-center gap-2 justify-between rounded-lg border bg-white border-slate-200 px-3 py-2 dark:border-slate-800 dark:bg-slate-900"
                >
                    <div className="flex flex-1 min-w-0 gap-2 items-center">
                        <input
                            type="checkbox"
                            checked={task.status === "Done"}
                            onChange={() => handleToggle(task.id)}
                            readOnly
                        />
                        <Link to={`/tasks/${task.id}`} className="flex flex-1 gap-2 min-w-0 items-center">
                            <span className={`truncate min-w-0 ${task.status === 'Done' ? 'line-through text-slate-400' : ''}`}>{task.title}</span>
                            <span className="text-xs px-3 py-1 rounded-full border border-slate-300 bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-900">{task.status}</span>
                        </Link>
                    </div>

                    <button
                        type="button"
                        onClick={() => onDelete(task.id)}
                        className="text-xs text-red-500 cursor-pointer"
                    >
                        Delete
                    </button>
                </li>
            ))}
        </ul>
    )
}