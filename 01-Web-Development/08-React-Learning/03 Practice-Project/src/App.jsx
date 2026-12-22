import { Routes, Route, Link } from 'react-router-dom';
import { Home } from "./Components/Home.jsx";
import { Users } from "./Components/About.jsx";

function App() {
    return (
        <div>
            <nav>
                <Link to='/'>Home</Link> | <Link to="/users">Users</Link>
            </nav>

            <Routes>
                <Route path='/' element={<Home />} />
                <Route path='/users' element={<Users />} />
                <Route path='*' element={<h1>Page Not Found</h1>} />
            </Routes>
        </div>
    )
}

export default App;