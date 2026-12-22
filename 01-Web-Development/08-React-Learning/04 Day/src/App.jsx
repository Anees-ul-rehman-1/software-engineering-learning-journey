import { Routes, Route, Link } from 'react-router-dom';
import { UserList } from "./Components/UserList.jsx";
import { Home } from "./Components/Home.jsx";
import { UserDetails } from './Components/UserDetails.jsx';
import { useTheme } from './Components/ThemeContext.jsx';
import { Query } from './Components/Query.jsx';

function App() {
    const { theme, toggleTheme } = useTheme();
    return <>
        <nav className={theme === 'dark' ? 'bg-gray-900 text-white p-2 border-b-2 border-gray-300' : 'bg-white text-black p-2 border border-gray-300'}>
            <Link to='/'>Home</Link>
            <Link to='/users'>Users</Link>
            <Link to='/tenStackQuery'>Ten Stack Query</Link>

            <button onClick={toggleTheme} className='border ml-100 px-3 py-1 rounded'>
                Theme: {theme}
            </button>
        </nav>

        <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/users' element={<UserList />} />
            <Route path='/users/:id' element={<UserDetails />} />
            <Route path='/tenStackQuery' element={<Query />} />
            <Route path='*' element={<h1>Page Not Found</h1>} />
        </Routes>
    </>
}

export default App;