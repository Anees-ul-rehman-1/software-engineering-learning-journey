/* eslint-disable react-hooks/set-state-in-effect */

import { Routes, Route } from "react-router-dom";
import { MainLayout } from "./layouts/MainLayout.jsx";
import { Home } from "./pages/Home.jsx";
import { TaskDetails } from "./pages/TaskDetails.jsx";
import { NotFound } from "./pages/NotFound.jsx";
import { useEffect, useState } from "react";
import { supabase } from "./lib/supabase.js";
import { AuthCard } from "./components/AuthCard.jsx";
import { getTasks, addTask, toggleTask, deleteTask } from "./lib/taskApi.js";



export default function App() {
    const [tasks, setTasks] = useState([]);
    const [session, setSession] = useState(null);
    const [checkingSession, setCheckingSession] = useState(true);

    useEffect(() => {
        supabase.auth.getSession().then(({ data }) => {
            setSession(data.session);
            setCheckingSession(false);
        });

        const { data: { subscription } } = supabase.auth.onAuthStateChange(
            (_event, nextSession) => {
                setSession(nextSession);
            }
        );

        return () => subscription.unsubscribe();
    }, []);

    useEffect(() => {
        if (!session) {
            setTasks([]);
            return;
        }

        getTasks()
            .then((rows) => setTasks(rows))
            .catch(err => console.error("Failed to load tasks:", err));
    }, [session]);

    async function handleAddTask(newTask) {
        const created = await addTask(newTask);
        setTasks(prev => [created, ...prev]);
    }

    async function handleToggle(id) {
        const current = tasks.find(task => task.id === id);
        if (!current) return;

        const nextStatus = current.status === "Done" ? "Open" : "Done";
        const updated = await toggleTask(id, nextStatus);

        setTasks(prev =>
            prev.map(task => (task.id === id ? updated : task))
        );
    }

    async function handleDlt(id) {
        await deleteTask(id);
        setTasks((prev) => prev.filter(task => task.id !== id));
    }

    if (checkingSession) {
        return <p>Loading...</p>
    }

    if (!session) {
        return <AuthCard />
    }

    return (<>
        <MainLayout >
            <Routes>
                <Route path="/" element={<Home tasks={tasks} onAddTask={handleAddTask} handleToggle={handleToggle} handleDlt={handleDlt} />} />
                <Route path="/tasks/:id" element={<TaskDetails tasks={tasks} handleToggle={handleToggle} handleDlt={handleDlt} />} />
                <Route path="*" element={<NotFound />} />
            </Routes>
        </MainLayout>
    </>
    )
}