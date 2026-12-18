import { useState } from "react";

function ShowHide() {
    const [show, setShow] = useState(false);
    return <>
        {show && <p>Ye chhupa hua message hai</p>}
        <button
            onClick={() => setShow( prev => !prev)}
            className="bg-blue-700 text-white mt-2 px-5">
                {show ? "Hide" : "Show"}
            </button>
    </>
}

export { ShowHide }