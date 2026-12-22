import { App1 } from './Components/App1'

function App() {
    return <>
        <h1>Ye wala as ko yahan tak props drilling se aa raha hai</h1>
        <Profile name="Ali" />
        <br /><br />
        <h1>Ye CreateContext and useContext se aa raha hai</h1>
        <App1 />
    </>
}

function Profile({ name }) {
    return <Header name={name} />
}

function Header({ name }) {
    return <Button name={name} />
}

function Button({ name }) {
    return <button>{name}</button>
}

export { App }