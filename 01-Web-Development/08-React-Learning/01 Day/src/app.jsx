const people = [
    { id: 12, name: "Anees", hobby: "Programming" },
    { id: 14, name: "Yasir Ul Rehman", hobby: "Content Creator" },
    { id: 15, name: "Khalid", hobby: "Content Creator", age: 21 },
    { id: 16, name: "Aliza", hobby: "Foody"}
];

function Second(props) {
    return <div>
        <h2>Id: {props.id}</h2>
        <p>Name: {props.name}</p>
        <p>Hobby: {props.hobby}</p>
        {props.age && <p>Age: {props.age}</p>}
    </div>
}

export { Second, people }