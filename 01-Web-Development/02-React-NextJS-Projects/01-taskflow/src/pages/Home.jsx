import { useState } from "react";
import { Card } from "../components/Card.jsx";
import { Form } from "../components/Form.jsx";
import { TasksList } from "../components/TasksList.jsx";
import { Search } from "lucide-react";
import { EmptyPage } from "../components/EmptyPage.jsx";
import { useLoadDemo } from "../hooks/useLoadDemo.js";


const FILTERS = [
    { id: "all", label: "All" },
    { id: "Open", label: "Open" },
    { id: "Done", label: "Done" }
]


export function Home({ tasks, setTasks, handleToggle, handleDlt }) {
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("all");
    const { isLoadingDemo, fetchDemo } = useLoadDemo(setTasks);

    const query = search.trim().toLowerCase();
    const filteredTask = tasks.filter(task => {
        const matchesStatus = status === "all" || task.status === status;
        const matchesSearch = task.title.toLowerCase().includes(query) || task.description.toLowerCase().includes(query) || task.category.toLowerCase().includes(query);
        return matchesStatus && matchesSearch;
    });


    function addTask({ id, title, description, category, status, createdAt }) {
        setTasks(prev => ([...prev, { id: id, title: title, description: description, category: category, status: status, createdAt: createdAt }]));
    }

    function handleChange(e) {
        const { value } = e.target;
        setSearch(value);
    }



    return (
        <>
            <section className="w-full sm:w-[80%] mx-auto flex flex-col gap-4 px-4 pt-4 sm:p-0 sm:pt-8">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Welcome back, User</h1>
                    <p>Manage your daily personal and team tasks.</p>
                </div>
                <div className="flex flex-wrap gap-3 ">
                    <Card type="Total Tasks" num={tasks.length} />
                    <Card type="Open Tasks" num={tasks.filter(task => task.status === 'Open').length} />
                    <Card type="Done Tasks" num={tasks.filter(task => task.status === 'Done').length} />
                </div>
            </section>

            <section className="w-full sm:w-[80%] mx-auto flex flex-col gap-4 px-4 sm:p-0">
                <Form onAddTask={addTask} />
            </section>

            <section className="w-full sm:w-[80%] mx-auto flex flex-wrap justify-between gap-3 px-4 sm:p-0">
                <label
                    htmlFor="search"
                    className="flex flex-1 min-w-60 max-w-sm items-center gap-2 border border-slate-200 bg-white py-1.5 px-3 rounded focus-within:border-blue-300 dark:bg-slate-900 dark:border-slate-800"
                >
                    <Search size={15} aria-hidden="true" className="shrink-0 text-slate-400" />
                    <input
                        type="search"
                        value={search}
                        id="search"
                        name="search"
                        aria-label="Search tasks"
                        onChange={handleChange}
                        placeholder="Search tasks. . ."
                        className="w-full bg-transparent text-sm border-none outline-none placeholder:text-slate-400"
                    />
                </label>

                <div className="flex gap-5 items-center    rounded-lg border border-slate-200 bg-slate-50 p-1 dark:border-slate-800 dark:bg-slate-900">

                    {FILTERS.map((f) => {
                        const isActive = status === f.id
                        return (
                            <button
                                key={f.id}
                                type="button"
                                aria-pressed={isActive}
                                onClick={() => setStatus(f.id)}
                                className={`rounded-md px-2.5 py-1 text-xs font-medium ${isActive
                                    ? "bg-white text-slate-900 shadow-sm dark:bg-slate-800 dark:text-slate-100"
                                    : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
                                    }`}
                            >
                                {f.label}
                            </button>
                        );
                    })}
                </div>
            </section>

            <section className="w-full sm:w-[80%] mx-auto flex flex-wrap justify-between gap-3 px-4 sm:p-0 mt-4">
                {tasks.length === 0 ? (
                    <EmptyPage
                        title="No tasks yet"
                        description="Add your first task above or load sample tasks to try out the dashboards."
                        action={
                            <button
                                type="button"
                                disabled={isLoadingDemo}
                                onClick={fetchDemo}
                                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-xs transition-all duration-150 hover:bg-blue-500 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                            >
                                {isLoadingDemo ? "Loading. . ." : "Load Demo Tasks"}
                            </button>
                        }
                    />
                ) : filteredTask.length === 0 ? (
                    <EmptyPage
                        title="No matching tasks"
                        description="Try changing your search text or status filter."
                    />
                ) : (
                    <TasksList tasks={filteredTask} onDelete={handleDlt} handleToggle={handleToggle} />
                )}
            </section>
        </>
    )
}
