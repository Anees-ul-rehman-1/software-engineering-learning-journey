import { useState } from 'react';
import { Plus } from 'lucide-react';

function Form({ onAddNote }) {
    const [note, setNote] = useState({ title: "", category: "", description: "" });
    const [errors, setErrors] = useState({ title: "", category: "" });


    function handleChange(e) {
        const { name, value } = e.target;
        setNote(prev => ({ ...prev, [name]: value }))
    }

    function handleSubmit(e) {
        e.preventDefault();
        const newErrors = {};

        if (!note.title.trim()) {
            newErrors.title = "Title can't be empty";
        } else if (note.title.length < 3) {
            newErrors.title = "Title must be at least 3 characters";
        }

        if (!note.category) {
            newErrors.category = "Please select category";
        }

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        setErrors({});
        onAddNote({
            title: note.title.trim(),
            category: note.category,
            description: note.description,
        });
        setNote({ title: '', category: '', description: '' });

    }

    return <>
        <form
            noValidate
            className="flex flex-wrap items-start gap-5 w-full"
            onSubmit={handleSubmit}
        >
            <div className="flex flex-1 flex-col gap-1 min-w-60">
                <label className="font-semibold" htmlFor="title">
                    Note title:
                </label>
                <input
                    value={note.title}
                    className="border border-gray-300 p-1 rounded"
                    type="text"
                    id="title"
                    name="title"
                    placeholder="e.g., Learn React Hooks"
                    onChange={handleChange}
                />
                <p className="text-red-500 text-sm ">
                    {errors.title || ""}
                </p>
            </div>

            <div className="flex flex-1 flex-col gap-1 min-w-60">
                <label className="font-semibold" htmlFor="category">
                    Category:
                </label>
                <select
                    value={note.category}
                    className="border border-gray-300 p-1 rounded"
                    id="category"
                    name="category"
                    onChange={handleChange}
                    required
                >
                    <option value="" disabled>Select Category</option>
                    <option value="Study">Study</option>
                    <option value="Work">Work</option>
                    <option value="Personal">Personal</option>
                </select>
                <p className="text-red-500 text-sm">
                    {errors.category || ""}
                </p>
            </div>

            <div className='flex flex-1 flex-col gap-1'>
                <label className='font-semibold' htmlFor="description">Description: (optional)</label>
                <textarea rows={1}
                    value={note.description}
                    name="description"
                    id="description"
                    onChange={handleChange}
                    className='border border-gray-300 p-1 rounded'>
                </textarea>
            </div>

            <button
                type="submit"
                className="flex items-center gap-1 bg-blue-700 text-white font-semibold px-5 py-1 mt-7 rounded shrink-0 cursor-pointer"
            >
                <Plus size={15} />
                <span>Add</span>
            </button>
        </form>
    </>
}

export { Form }