import { useMutation } from "@tanstack/react-query";

async function getDemoTask() {
    const res = await fetch("https://dummyjson.com/todos?limit=10");
    if (!res.ok) throw new Error("Failed to load demo tasks");
    return res.json();
}

export function useLoadDemo(setTasks) {
    const { mutate, isPending, error } = useMutation({
        mutationFn: getDemoTask,
        onSuccess: (data) => {
            const formatted = data.todos.map((item) => ({
                id: `demo-${item.id}`,
                title: item.todo,
                description: "Imported demo task from API",
                category: "Demo",
                status: item.completed ? "Done" : "Open",
                createdAt: new Date().toISOString(),
            }))
            setTasks(formatted);
        },
        onError: (err) => console.error(err)

    })
    return { isLoadingDemo: isPending, fetchDemo: () => mutate(), error };
}


