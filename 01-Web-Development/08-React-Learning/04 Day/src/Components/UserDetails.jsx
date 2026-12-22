;
import { useParams, useNavigate } from "react-router-dom";
import { useTheme } from "./ThemeContext";
import { useFetch } from "./useFetch.js";

function UserDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { theme } = useTheme();
    const { data, isLoading, error } = useFetch(`https://jsonplaceholder.typicode.com/users/${id}`);


    if (isLoading) return <p>Loading . . .</p>
    if (error) return <p>Error: {error}</p>

    return <>
        <div className={theme === 'dark' ? 'bg-gray-900 text-white min-h-screen p-6' : 'bg-white text-black min-h-screen p-6'}>
            <br />
            <button onClick={() => navigate("/users")}>All Users</button>
            <br />
            <button onClick={() => navigate(-1)}>Back</button>

            <h1 className="text-xl font-semibold">UserDetails Page</h1>
            <br />
            <br />
            <p>UserId: {data.id}</p>
            <p>UserName: {data.name}</p>
            <p>UserEmail: {data.email}</p>
            <p>UserPhone: {data.phone}</p>
        </div>
    </>
}

export { UserDetails }