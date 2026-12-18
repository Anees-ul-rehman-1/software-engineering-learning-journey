import { useState } from "react";

function Validate() {
    const [errors, setErrors] = useState({});
    const [users, setUsers] = useState([]);
    const [form, setForm] = useState({ name: "", email: "", password: "" })

    function handleChange(e) {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));

        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: "" }));
        }
    }

    function handleSubmit(e) {
        e.preventDefault();
        const foundErrors = validation(form);
        setErrors(foundErrors);

        if (Object.keys(foundErrors).length > 0) return;

        const newUser = { ...form, id: Date.now() };
        setUsers(prev => [...prev, newUser]);


        setForm({ name: "", email: "", password: "" });
    }

    return (
        <div className="p-5">
            <form onSubmit={handleSubmit} noValidate>
                <div>
                    <input
                        value={form.name}
                        type="text"
                        name="name"
                        className="border mt-5"
                        placeholder="enter your name"
                        onChange={handleChange} />
                    {errors.name && <p className="text-red-500">{errors.name}</p>}
                </div>

                <div>
                    <input
                        value={form.email}
                        type="email"
                        name="email"
                        className="border mt-5"
                        placeholder="enter your email"
                        onChange={handleChange} />
                    {errors.email && <p className="text-red-500">{errors.email}</p>}
                </div>

                <div>
                    <input
                        value={form.password}
                        type="password"
                        name="password"
                        className="border mt-5"
                        placeholder="enter your password"
                        onChange={handleChange} />
                    {errors.password && <p className="text-red-500">{errors.password}</p>}
                </div>

                <button type="submit" className="bg-blue-500 text-white px-5 mt-5">
                    Submit
                </button>
            </form>

            <div className="mt-8">
                <h2 className="font-bold">Registered Users:</h2>
                <ul>
                    {users.map(user => (
                        <li key={user.id} className="border-b py-2">
                            {user.id} — {user.name} — {user.email}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}


function validation(data) {
    const newErrors = {};

    if (data.name.trim() === "") newErrors.name = "Name is required";

    if (data.email.trim() === "") newErrors.email = "Email is required";
    else if (!data.email.includes('@') || !data.email.includes('.')) newErrors.email = "Email should contain '.' and @";

    if (data.password.trim() === "") newErrors.password = "Password is required";
    else if (data.password.length < 6) newErrors.password = "Password length should 6 or more."


    return newErrors;
}


export { Validate }