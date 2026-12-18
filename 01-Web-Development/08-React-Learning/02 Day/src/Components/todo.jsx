import { useState } from "react";

function TodoList() {
    const [text, setText] = useState("");
    const [todos, setTodos] = useState([]);


    function handleAdd() {
        if (text.trim() === "") return;

        const newTodo = { id: Date.now(), text: text, done: false }

        setTodos(prev => [...prev, newTodo]);
        setText("");
    }

    function handleDlt(id) {
        setTodos(prev => prev.filter(todo => todo.id !== id));
    }

    function handleToggle(id) {
        setTodos(prev => prev.map(todo => todo.id === id ? { ...todo, done: !todo.done } : todo));
    }

    return <>
        <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="border"
            placeholder="enter new task"
        />
        <br />
        <button onClick={handleAdd} className="bg-blue-700 px-5 mt-2 text-white">Add</button>

        <ul>
            {todos.map((todo) => (
                <li key={todo.id}>
                    <input
                        type="checkbox"
                        checked={todo.done}
                        onChange={() => handleToggle(todo.id)}
                    />
                    <span className={todo.done ? "line-through" : ""}>{todo.text}</span>

                    <button onClick={() => handleDlt(todo.id)} className="bg-red-200 px-5 mt-1">Delete</button>
                </li>
            ))}
        </ul>
        <p>Total tasks: {todos.length}</p>
        <p>Completed tasks: {todos.filter(todo => todo.done).length}</p>
    </>
}

export { TodoList }
