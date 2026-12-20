import { NotepadText } from 'lucide-react';

function Navbar({ searchQuery, onSearchChange, length }) {
    return (
        <nav className='p-4 flex flex-wrap gap-2 item-center sm:gap-5'>
            <a href="#" className='flex gap-1 items-center'>
                <NotepadText className='text-blue-500' size={30} />
                <span className='font-bold text-xl'>Notes</span>
            </a>

            <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className='flex-1 border rounded-full px-3'
                placeholder='Search note by title . . .'
                name='search'
            />
            <div className='whitespace-nowrap flex flex-1 items-center justify-end gap-1'>
                <p className='font-semibold'>Total Notes: </p>
                <span>{length}</span>
            </div>
        </nav>
    )
}

export { Navbar }