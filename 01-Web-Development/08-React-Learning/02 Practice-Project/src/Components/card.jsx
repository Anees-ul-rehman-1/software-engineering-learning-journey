import { Trash2 } from "lucide-react";
import { formateDate } from "./formatDate.jsx";

const categoryStyles = {
    Work: "bg-blue-100 text-blue-800 border-blue-300",
    Personal: "bg-green-100 text-green-800 border-green-300",
    Study: "bg-purple-100 text-purple-800 border-purple-300",
};


function Card({ note, onDelete }) {
    const badgeColor = categoryStyles[note.category] ?? "bg-gray-100 text-gray-800";
    return <div className="flex flex-col p-4 justify-between border border-gray-300 rounded">

        <div className="flex flex-col gap-1">
            <span className={`${badgeColor} border rounded-xl px-3 font-semibold w-fit`}>{note.category}</span>
            <h3 className="text-xl font-semibold">{note.title}</h3>
            <p>{note.description}</p>
        </div>

        <div className="flex justify-between items-center ">
            <time className="text-xs text-gray-500">
                {formateDate(note.createdAt)}
            </time>
            <button
                className="bg-[#fcdfdf] text-red-500 border border-red-300 flex items-center gap-1 rounded-xl py-1 px-4 cursor-pointer"
                onClick={() => onDelete(note.id)}>
                <Trash2 size={15} />
                <span>Delete</span>
            </button>
        </div>
    </div>
}
export { Card }