import { useState, useRef } from "react";
import { Plus } from "lucide-react";


const WORKSPACES = ["Personal Workspace", "Work / Client", "Learning / Practice", "Errands / Home"];
const INITIAL_TASK = { title: "", description: "", category: WORKSPACES[0] }


export function Form({ onAddTask }) {
    const [task, setTask] = useState(INITIAL_TASK);
    const [isExpanded, setIsExpanded] = useState(false);
    const [error, setError] = useState("");
    const titleInputRef = useRef(null);

    function handleChange(e) {
        const { name, value } = e.target;
        setTask(prev => ({ ...prev, [name]: value }));
        setError("");
    }

    function handleCancel() {
        setTask(INITIAL_TASK);
        setIsExpanded(false);
        setError("");
    }

    function handleSubmit(e) {
        e.preventDefault();
        const cleanTitle = task.title.trim();
        if (!cleanTitle) {
            setError("Title Can't be empty");
            titleInputRef.current?.focus();
            return;
        } else if (cleanTitle.length < 5) {
            setError("Title should contain atleast 5 characters");
            titleInputRef.current?.focus();
            return;
        }

        onAddTask({
            id: crypto.randomUUID(),
            title: cleanTitle,
            description: task.description.trim(),
            category: task.category,
            status: "Open",
            createdAt: new Date().toISOString(),
        });

        setTask(INITIAL_TASK);
        setIsExpanded(false);

    }

    return (
        <form
            onSubmit={handleSubmit}
            noValidate
            className={`grid border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 rounded p-4 sm:py-5 ${isExpanded ? "gap-3" : "gap-0"}`}
        >
            <div className="flex gap-3 items-start">
                <div className="flex-1 flex flex-col gap-1">
                    <input
                        id="title"
                        value={task.title}
                        name="title"
                        type="text"
                        onChange={handleChange}
                        onFocus={() => setIsExpanded(true)}
                        aria-label="Task title"
                        ref={titleInputRef}
                        placeholder="Add a new task (e.g: Update portfolio README. . . )"
                        className="w-full border border-slate-200 bg-slate-50 py-1 px-3 rounded focus:outline-none focus:border-blue-300 dark:bg-slate-900 dark:border-slate-800"
                    />
                    {
                        error && <p className="text-red-400 dark:text-red-600">{error}</p>
                    }
                </div>

                {!isExpanded && (
                    <button
                        type="submit"
                        className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-xs transition-all duration-150 hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 active:scale-[0.98] dark:focus-visible:ring-offset-slate-900 cursor-pointer"
                    >
                        <Plus className="h-4 w-4" />
                        Add
                    </button>
                )}
            </div>

            <div
                inert={!isExpanded}
                className={`grid overflow-hidden transition-[grid-template-rows,opacity] duration-200 ease-out ${isExpanded ? 'grid-rows-[1fr] opacity-100 gap-3' : 'grid-rows-[0fr] opacity-0'}`}
            >

                <div className="min-h-0 flex flex-col gap-3">
                    <div className="flex flex-col gap-2">
                        <label htmlFor="description">Description (optional)</label>
                        <textarea
                            value={task.description}
                            id="description"
                            name="description"
                            onChange={handleChange}
                            placeholder="Add task description or notes. . ."
                            className="w-full border border-slate-200 bg-slate-50 py-1 px-3 rounded focus:outline-none focus:border-blue-300 dark:bg-slate-900 dark:border-slate-800"
                        ></textarea>
                    </div>

                    <div className="flex flex-col gap-2">
                        <label htmlFor="category">Category</label>
                        <select
                            value={task.category}
                            name="category"
                            id="category"
                            onChange={handleChange}
                            className="w-full border border-slate-200 bg-slate-50 py-1 px-3 rounded focus:outline-none focus:border-blue-300 dark:bg-slate-900 dark:border-slate-800
                    
                      [appearance:base-select]
                      [&::picker(select)]:[appearance:base-select]
                      [&::picker(select)]:mt-1
                      [&::picker(select)]:mb-1
                      [&::picker(select)]:rounded
                      [&::picker(select)]:border
                      [&::picker(select)]:border-slate-200
                      [&::picker(select)]:bg-slate-50
                      [&::picker(select)]:p-2
                      [&::picker(select)]:text-slate-500
                     dark:[&::picker(select)]:bg-slate-900
                     dark:[&::picker(select)]:border-slate-800
                      "
                        >
                            {WORKSPACES.map(item => (
                                <option key={item} value={item}>
                                    {item}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="flex justify-between mt-1">
                        <button
                            type="button"
                            onClick={handleCancel}
                            className="rounded-lg bg-slate-50 border border-slate-200 dark:border-slate-800 dark:bg-slate-900 px-4 py-2 text-sm font-medium shadow-xs transition-all duration-150 hover:bg-slate-100 dark:hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 active:scale-[0.98] dark:focus-visible:ring-offset-slate-900 cursor-pointer"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-xs transition-all duration-150 hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 active:scale-[0.98] dark:focus-visible:ring-offset-slate-900 cursor-pointer"
                        >
                            <Plus className="h-4 w-4" />
                            Add
                        </button>
                    </div>
                </div>
            </div>
        </form>
    )
}