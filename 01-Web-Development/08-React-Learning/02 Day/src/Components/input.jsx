import { useState } from "react";

function InputState() {
    const [text, setText] = useState("wanna change this use input box");
    return <>
        <br />
        <input type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="border mt-5"
            placeholder="This is InputState . . ." />
        <p>You Wrote: {text}</p>
    </>
}

export { InputState }