import { createContext, useContext } from "react";
import { useLocaStorage } from "./useLocalStorage.js";

const ThemeContext = createContext();

function ThemeProvider({ children }) {
    const [theme, setTheme] = useLocaStorage("theme", "light");

    function toggleTheme() {
        setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
    }

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    )
}


function useTheme() {
    return useContext(ThemeContext);
}


export { ThemeProvider, useTheme }



