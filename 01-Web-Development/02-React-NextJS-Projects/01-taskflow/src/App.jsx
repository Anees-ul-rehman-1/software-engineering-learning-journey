import { Routes, Route } from "react-router-dom";
import { useLocalStorage } from "./hooks/useLocalStorage.js";
import { MainLayout } from "./layouts/MainLayout.jsx";
import { Home } from "./pages/Home.jsx";
import { TaskDetails } from "./pages/TaskDetails.jsx";
import { NotFound } from "./pages/NotFound.jsx";

export default function App() {
    const [tasks, setTasks] = useLocalStorage("tasks", []);

    function handleToggle(id) {
        setTasks((prev) =>
            prev.map((task) =>
                task.id === id
                    ? { ...task, status: task.status === "Done" ? "Open" : "Done" }
                    : task
            )
        )
    }

    function handleDlt(id) {
        const updateTasks = tasks.filter(task => task.id !== id)
        setTasks(updateTasks);
    }

        return (<>
            <MainLayout >
                <Routes>
                    <Route path="/" element={<Home tasks={tasks} setTasks={setTasks} handleToggle={handleToggle} handleDlt={handleDlt} />} />
                    <Route path="/tasks/:id" element={<TaskDetails tasks={tasks} handleToggle={handleToggle} handleDlt={handleDlt} />} />
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </MainLayout>

        </>
        )
}