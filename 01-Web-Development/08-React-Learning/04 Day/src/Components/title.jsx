import { useEffect, useState } from "react";

function Title() {
    const [count, setCount] = useState(0);
    const [name, setName] = useState("");

    useEffect(() => {
        document.title = `Count: ${count}`;
        console.log("mounted");
    }, [count]);

    function handleChange(e) {
        setName(e.target.value);
    }

    return <>
        <input type="text"
            value={name}
            className="border border-gray-400"
            placeholder="Enter name here . . ."
            onChange={handleChange}
        />
        <p>Name is: {name}</p>
        <button
            className="bg-blue-500 text-white px-5 py-1 cursor-pointer"
            onClick={() => setCount(c => c + 1)}>
            Clicked: {count}
        </button>
    </>
}

export { Title }