import { useEffect, useState } from "react";

function useFetch(url) {
    const [data, setData] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!url) return;

        const controller = new AbortController();

        async function fetchData() {
            setIsLoading(true);
            setError(null);

            try {
                const res = await fetch(url, { signal: controller.signal });
                if (!res.ok) throw new Error(`Request Failed (${res.status})`);

                const json = await res.json();

                setData(json);
            } catch (err) {
                if (!controller.signal.aborted)
                    setError(err.message);
            } finally {
                if (!controller.signal.aborted) setIsLoading(false);
            }
        }
        fetchData();
        return () => controller.abort();
    }, [url])
    return { data, isLoading, error }
}

export { useFetch }