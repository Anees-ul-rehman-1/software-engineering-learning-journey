import { useEffect, useState } from "react";

function Counter() {
    const [count, setCount] = useState(0);
    const [name, setName] = useState("");

    useEffect(() => {
        document.title = `Count: ${count}`;
        console.log("count changed:", count);
    }, [count]);


    function handleChange(e) {
        setName(e.target.value);
    }
    return <>
        <br />
        <br />
        <input type="text"
            value={name}
            className="border border-gray-400"
            placeholder="Enter name here . . ."
            onChange={handleChange}
        />
        <p>Name is: {name}</p>

        <button
            className="bg-blue-500 text-white px-5 py-1 mt-5 cursor-pointer"
            onClick={() => setCount(prev => prev + 1)}
        >
            Counted: {count}
        </button>
    </>;
}

export { Counter };