import { useMutation } from "@tanstack/react-query";

async function getDemoTask() {
    const res = await fetch("https://dummyjson.com/todos?limit=10");
    if (!res.ok) throw new Error("Failed to load demo tasks");
    return res.json();
}

export function useLoadDemo(onAddTask) {
    const { mutate, isPending, error } = useMutation({
        mutationFn: getDemoTask,

        onSuccess: async (data) => {
            await Promise.all(
                data.todos.map((item) =>
                    onAddTask({ title: item.todo, description: "Imported demo task from API", category: "Demo" })
                )
            )
        },

        onError: (err) => console.error(err)

    })
    return { isLoadingDemo: isPending, fetchDemo: () => mutate(), error };
}


