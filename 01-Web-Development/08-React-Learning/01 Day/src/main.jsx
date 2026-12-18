import { createRoot } from "react-dom/client";
import { Second, people } from "./app.jsx";


const root = createRoot(document.getElementById("root"));
root.render(
    <>
        <h1 className="font-bold text-2xl">Anees Ul Rehman</h1>
        <h2>Anees Ul Rehman</h2>
    </>
)

function Name() {
    return <h1 className="font-bold text-4xl">Anees Ul Rehman</h1>;
}

root.render(
    <>
        <Name />
        <Name />
        <Name />
    </>
);

function Name2() {
    return <h1>Anees Ul Rehman</h1>;
}

function greet(name) {
    return "Hello " + name;
}
greet();

function Name3(obj) {
    return <h1>Salam, {obj.name}</h1>
}

function App() {
    const names = ["Anees", "Khalid", "Yasir"];
    return (
        <div>
            <Name2 />
            <Name2 />
            <Name2 />
            <Hobby />
            <Hobby hobby="Coding" />
            <Hobby hobby="programming" name="Python" />
            <Hobby hobby="C++" />
            <Name3 name="Anees" />
            <Name3 name="Khalid" />
            <Name3 name="Yasir Ul Rehman" />

            <Status isOnline={true} />
            <Status isOnline={false} />
            <Status2 isOnline={true} />
            <Status2 isOnline={false} />


            <Badge discount={20} />
            <Badge />
            <Badge2 discount={40} />
            <Badge2 />
            <Hobby age="20" />

            <div>
                {names.map((n) => {
                    <Name3 name={n} />
                })}
            </div>

            <div>
                {people.map((n) => (
                    <Second key={n.id} id={n.id} name={n.name} hobby={n.hobby} age={n.age} />
                ))}
            </div>
        </div>
    );
}

function Hobby(props) {
    return <div>
        <p>I Like {props.hobby ?? "coding"} and I love {props.name ?? "everyone"}</p>
        {props.age && <span>I Am {props.age} years old.</span>}
    </div>
}

function Status({ isOnline }) {
    return <p>{isOnline ? "Online" : "Offline"}</p>;
}

function Status2(props) {
    return <p>{props.isOnline ? "Online" : "Offline"}</p>
}

function Badge2(props) {
    return <div>
        <p>Product</p>
        {props.discount && <span>Discount: {props.discount}%</span>}
    </div>
}

function Badge({ discount }) {
    return (
        <div>
            <p>Product</p>
            {discount && <span>Discount: {discount}%</span>}
        </div>
    );
}


root.render(<App />);