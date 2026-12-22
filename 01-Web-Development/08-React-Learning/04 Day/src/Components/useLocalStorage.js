import { useEffect, useState } from "react";

function useLocaStorage(key, initialValue) {
    const [value, setValue] = useState(() => {
        try {
            const saved = localStorage.getItem(key);
            return saved !== null ? JSON.parse(saved) : initialValue;
        } catch {
            return initialValue;
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch {
            // stoarege full ya blocked ho to app crash se bache
        }
    }, [key, value]);

    return [value, setValue];
}

export { useLocaStorage }