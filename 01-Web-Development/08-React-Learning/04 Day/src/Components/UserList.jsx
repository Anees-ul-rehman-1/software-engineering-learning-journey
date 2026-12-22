import { Link } from "react-router-dom";
import { useTheme } from "./ThemeContext";
import { useFetch } from "./useFetch.js";


function UserList() {
    const { data, isLoading, error } = useFetch("https://jsonplaceholder.typicode.com/users");
    const { theme } = useTheme();

    if (isLoading) return <p>Loading . . .</p>;
    if (error) return <p>Error: {error}</p>

    return <>
        <ul className={theme === 'dark' ? 'bg-gray-900 text-white px-6 min-h-screen space-y-3 pt-10' : 'bg-white text-black px-6 min-h-screen space-y-3 pt-10'}>
            {data.map(user => (
                <li key={user.id}>
                    <Link to={`/users/${user.id}`}>{user.name}</Link>
                </li>
            ))}
        </ul>
    </>
}

export { UserList }