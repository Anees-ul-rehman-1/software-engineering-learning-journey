import { useState } from "react";

function LiveState() {
    const [text, setText] = useState("");

    return <>
        <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="border p-1"
            placeholder="Yahan kuch likheen"
        />
        <p>Tumen likha: {text}</p>
        <p>
            {text.length === 0 ? "Kuch Likho" : `Characters: ${text.length}`}
        </p>
    </>
}

export { LiveState }