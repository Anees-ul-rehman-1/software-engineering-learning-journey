import { useState } from "react";

function CounterC() {
    const [count, setCount] = useState(0);

    function increase() {
        setCount(prev => prev + 1);
    }

    function decrease() {
        setCount(prev => prev - 1);
    }

    function reset() {
        setCount(0);
    }

    return (
        <div>
            <p>Count: {count}</p>
            <button onClick={increase} className="bg-blue-700 text-white px-5">Add</button>
            <br />
            <button onClick={decrease} className="bg-blue-700 text-white px-5 mt-2">Minus</button>
            <br />
            <button onClick={reset} className="bg-blue-700 text-white px-5 mt-2">Reset</button>
        </div>
    )
}

export { CounterC }