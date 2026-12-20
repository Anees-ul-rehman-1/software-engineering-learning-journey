import { useState, useEffect } from "react";
import { UserDetails } from "./UserDetails.jsx";

function UserList() {
    const [data, setData] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedId, setSelectedId] = useState(null);

    useEffect(() => {
        async function load() {
            try {
                const res = await fetch("https://jsonplaceholder.typicode.com/users");
                if (!res.ok) throw new Error(`HTTP error: ${res.status}`);

                const users = await res.json();
                setData(users);
            } catch (err) {
                setError(err.message);
            } finally {
                setIsLoading(false);
            }
        }
        load();
    }, []);

    if (isLoading) return <p>Loading . . .</p>;
    if (error) return <p>Error: {error}</p>

    return <>
        <ul className="space-y-3">
            {data.map(user => (
                <li key={user.id}>
                    <button
                        onClick={() => setSelectedId(user.id)}
                    >
                        User: {user.id}----{user.name}
                    </button>
                </li>
            ))}
        </ul>
        <UserDetails id={selectedId} />
    </>
}

export { UserList }