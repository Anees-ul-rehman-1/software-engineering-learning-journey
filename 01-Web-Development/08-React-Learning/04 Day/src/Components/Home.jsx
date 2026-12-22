import { Fetch } from "./fetch.jsx";
import { Title } from "./title.jsx";
import { Counter } from "./practice.jsx";
import { useTheme } from "./ThemeContext.jsx";

function Home() {
    const { theme } = useTheme();
    return <>
        <div className={theme === 'dark' ? 'bg-gray-900 text-white px-6 min-h-screen pt-10' : 'bg-white text-black px-6 min-h-screen pt-10'}>
            <Title />
            <Counter />
            <Fetch />
            <br /><br /><br />
            <br /><br />
        </div>
    </>
}

export { Home }