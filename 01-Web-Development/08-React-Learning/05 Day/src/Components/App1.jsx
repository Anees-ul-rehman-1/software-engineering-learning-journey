import { createContext, useContext } from "react";
import { ThemeContext } from "./ThemeContext";

const NameContext = createContext();

function App1() {
    return (
        <NameContext.Provider value="Ali">
            <Profile />
        </NameContext.Provider>
    )
}

function Profile() {
    return <Header />
}

function Header() {
    return <Button />
}

function Button() {
    const name = useContext(NameContext);
    const { theme, toggleTheme } = useContext(ThemeContext);
    return <>
        <button>{name}</button>
        <button onClick={toggleTheme}>
            Theme: {theme}
        </button>
    </>
}

export { App1 }