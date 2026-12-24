import { useState, useEffect } from "react";

export function useLocalStorage(key, initialValue) {
    const [savedVal, setSavedVal] = useState(() => {
        try {
            const item = window.localStorage.getItem(key);
            if (item !== null) return JSON.parse(item);
        } catch {
            //
        }
        return typeof initialValue === 'function' ? initialValue() : initialValue;
    });

    useEffect(() => {
        try {
            window.localStorage.setItem(key, JSON.stringify(savedVal));
        } catch {
            //
        }
    }, [key, savedVal]);

    return [savedVal, setSavedVal]
}