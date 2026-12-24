import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

export function useTheme() {
    const context = useContext(ThemeContext);
    if (!context) throw new Error("useTheme Must by used inside a ThemeProvider");

    return context;
}