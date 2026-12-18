import { useState } from "react";

function MultiInput() {
    const [id, setId] = useState(1);
    const [form, setForm] = useState({ id: id, name: "", email: "", password: "" });

    function handleChange(e) {
        setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    }

    function handleSubmit(e) {
        e.preventDefault();
        console.log("Submitted Data:", form);

        const nextId = id + 1;
        setId(nextId);
        setForm({ id: nextId, name: "", email: "", password: "" });
    }

    return (
        <>
            <form onSubmit={handleSubmit}>
                <input type="text" className="border mt-5" name="name" value={form.name} onChange={handleChange} placeholder="Your name . . ." />
                <br />
                <input type="email" className="border mt-5" name="email" value={form.email} onChange={handleChange} placeholder="Email address . . ." />
                <br />
                <input type="password" className="border mt-5" name="password" value={form.password} onChange={handleChange} placeholder="Enter password" />
                <br />
                <button type="submit" className="px-5 bg-blue-500 text-white mt-5">Submit</button>
            </form>
            <div>
                <p>Submitted data: {form.id}</p>
                <span>ID: {form.id}</span>
                <p>Name: {form.name}</p>
                <p>Email: {form.email}</p>
                <p>Password: {form.password}</p>
            </div>
        </>
    )
}

export { MultiInput }