
import { Title } from "./Components/title.jsx";
import { Counter } from "./Components/practice.jsx";
import { Fetch } from "./Components/fetch.jsx";
import { UserList } from "./Components/UserList.jsx";

function App() {
    return <>
        <Title />
        <Counter />
        <Fetch />
        <br /><br /><br />
        <UserList />
        <br /><br />
    </>
}

export default App;