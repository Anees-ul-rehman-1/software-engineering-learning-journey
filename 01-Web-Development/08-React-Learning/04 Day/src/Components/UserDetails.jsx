import { useState, useEffect } from "react";

function UserDetails({ id }) {
    const [userDetail, setUserDetail] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (id == null) return;

        const controller = new AbortController();

        async function fetchDetails() {
            setIsLoading(true);
            setError(null);

            try {
                const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, { signal: controller.signal });
                if (!res.ok) throw new Error("Can't find user");

                const data = await res.json();
                setUserDetail(data);
            } catch (err) {
                if (err.name !== "AbortError") {
                    setError(err.message);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setIsLoading(false);
                }
            }
        }
        fetchDetails();

        return () => controller.abort();
    }, [id]);

    if (isLoading) return <p>Loading . . .</p>
    if (error) return <p>Error: {error}</p>
    if (!userDetail) return null;

    return <>
        <div>
            <p>UserId: {userDetail.id}</p>
            <p>UserName: {userDetail.name}</p>
            <p>UserEmail: {userDetail.email}</p>
            <p>UserPhone: {userDetail.phone}</p>
        </div>
    </>
}

export { UserDetails }