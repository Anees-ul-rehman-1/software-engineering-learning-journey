import { useState } from "react";
import { CounterC } from "./Components/counter.jsx";
import { ShowHide } from "./Components/ShowHide.jsx";
import { InputState } from "./Components/input.jsx";
import { LiveState } from "./Components/LiveText.jsx";
import { TodoList } from "./Components/todo.jsx";

function CounterNormal() {
    let count = 0;

    function increase() {
        count++;
        console.log(count);
    }

    return (
        <div>
            <p>Count: {count}</p>
            <button onClick={increase} className="bg-blue-700 text-white px-5">Add</button>
        </div>
    )
}

function CounterState() {
    const [count, setCount] = useState(0);
    function decrease() {
        setCount(count - 1);
    }

    return (
        <div>
            <p>Count: {count}</p>
            <button onClick={() => setCount(count + 1)} className="px-5 bg-blue-700 text-white">Add</button>
            <br />
            <button onClick={decrease} className="px-5 bg-blue-700 text-white mt-2">Minus</button>
        </div>
    )
}

function App() {
    return <>
        <CounterNormal />
        <CounterState />
        <CounterC />
        <ShowHide />
        <InputState />
        <LiveState />
        <TodoList />
    </>
}



export { App }