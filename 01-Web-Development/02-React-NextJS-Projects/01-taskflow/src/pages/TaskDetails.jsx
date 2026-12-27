import { Link } from "react-router-dom";
import { ArrowLeft, Calendar, CheckCheck, Star, AlarmClockCheck } from "lucide-react";
import { useParams } from "react-router-dom";
import { EmptyPage } from "../components/EmptyPage.jsx"
import { useState } from "react";
import { formatDate } from "../utils/formatData.js";

export function TaskDetails({ tasks, handleToggle, handleDlt }) {
    const { id } = useParams();
    const [wasDeleted, setWasDeleted] = useState(false);
    const task = tasks.find(task => String(task.id) === id);

    function handleDeleteClick() {
        setWasDeleted(true);
        handleDlt(task.id);
    }

    return (
        <>
            <section className="w-full sm:w-[80%] mx-auto flex flex-col gap-4 px-4 pt-4 sm:p-0 sm:pt-8">
                <Link
                    to="/"
                    className="group inline-flex w-fit items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-blue-400 shadow-xs transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 active:scale-[0.98] dark:focus-visible:ring-offset-slate-900"
                >
                    <ArrowLeft className="h-4 w-4 transition-transform duration-150 group-hover:-translate-x-1.5" />
                    Back to Dashboard
                </Link>
            </section>

            {!task ? (
                <section
                    className="w-full divide-y divide-slate-200 sm:w-[80%] mx-auto flex flex-col px-4 py-4 sm:py-8 border border-slate-200 bg-white rounded dark:border-slate-800 dark:bg-slate-900 dark:divide-slate-700"
                >
                    <EmptyPage
                        title={wasDeleted ? "Task Deleted" : "Task not found"}
                        description={
                            wasDeleted
                                ? "This task has been removed from your list."
                                : "This task may have been deleted or the link is invalid."
                        } />
                </section>
            ) : (
                <section
                    className="w-full divide-y divide-slate-200 sm:w-[80%] mx-auto flex flex-col px-4 py-4 sm:py-8 border border-slate-200 bg-white rounded dark:border-slate-800 dark:bg-slate-900 dark:divide-slate-700">
                    <div className="pb-4 grid gap-2">
                        <div>
                            <span className="flex items-center gap-1 border w-fit px-3 rounded-2xl border-slate-200 bg-slate-50 dark:border-slate-900 dark:bg-slate-800">
                                <Star size={15} className="fill-blue-500 stroke-none" />
                                {task.status.toUpperCase()}
                            </span>
                            <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                                {task.title}
                            </h1>
                        </div>

                        <div
                            className="flex flex-col ">
                            <span className="font-semibold text-slate-900 dark:text-slate-200">Task ID: #{task.id}</span>
                            <div className="flex items-center gap-2">
                                <Calendar size={15} />
                                <span>Created: </span>
                                {formatDate(task.created_at)}
                            </div>
                        </div>

                        <div className="flex flex-col">
                            <span className="font-semibold text-slate-900 dark:text-slate-200">Category:</span>
                            <span>{task.category}</span>
                        </div>
                    </div>

                    <div className="pt-4 grid">
                        <span className="font-semibold text-slate-900 dark:text-slate-200">Description:</span>
                        <p>{task.description ? task.description : "Description has not added"}</p>

                        <div
                            className="flex justify-between mt-5"
                        >
                            <button
                                onClick={() => handleDeleteClick(task.id)}
                                className="text-red-500 border border-red-200 bg-red-50 px-3 py-1 text-sm rounded cursor-pointer dark:border-red-800 dark:bg-red-900/40"
                            >
                                Delete Task
                            </button>

                            <button
                                onClick={() => handleToggle(id)}
                                className="px-3 py-1  rounded group inline-flex items-center gap-2 bg-blue-600 text-sm font-medium text-white shadow-xs transition-all duration-150 hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 active:scale-[0.98] dark:focus-visible:ring-offset-slate-900 cursor-pointer"
                            >
                                {task.status === "Done"
                                    ? <div className="flex gap-1 items-center">
                                        <CheckCheck />
                                        Mark as Open
                                    </div>
                                    : <div className="flex gap-1 items-center">
                                        <AlarmClockCheck />
                                        Mark as Done
                                    </div>
                                }
                            </button>
                        </div>
                    </div>
                </section>)}
        </>
    )
}
