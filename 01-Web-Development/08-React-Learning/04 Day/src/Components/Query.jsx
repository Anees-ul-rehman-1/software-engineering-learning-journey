import { useQuery, QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useTheme } from "./ThemeContext";


const queryClient = new QueryClient();

function ChaiContent() {
    const { theme } = useTheme();
    const result = useQuery({
        queryKey: ["Chai"],
        queryFn: async () => {
            await new Promise(resolve => setTimeout(resolve, 1000));
            return { name: "Doodh Patti", price: 120 };
        }
    })

    if (result.isPending) {
        return <p>Chain ban rahi rahi. . .</p>
    }

    if (result.error) {
        return <p>Masla aa gaya hai: {result.error.message}</p>
    }

    return <div className={theme === 'dark' ? "bg-gray-900 text-white px-6 min-h-screen" : "min-h-screen bg-white text-black px-6"}>
        <h2>{result.data.name}</h2>
        <p>{result.data.price}</p>
    </div>
}

function Query() {

    return (
        <QueryClientProvider client={queryClient}>
            <ChaiContent />
        </QueryClientProvider>
    )
}


export { Query }