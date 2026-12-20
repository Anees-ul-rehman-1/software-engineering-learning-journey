import { useState } from "react";
import { Navbar } from "./Components/nav.jsx";
import { Form } from "./Components/form.jsx";
import { Card } from "./Components/card.jsx";

function App() {
    const [notes, setNotes] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");

    const normalizedQuery = searchQuery.trim().toLowerCase();

    const filteredNotes = normalizedQuery ? notes.filter((note) => note.title.toLowerCase().includes(normalizedQuery)) : notes;

    function handleAddNote(newNote) {
        setNotes(prev => [
            ...prev,
            {
                ...newNote,
                id: crypto.randomUUID(),
                createdAt: Date.now(),
            },
        ]);
    }

    function handleDltNote(id) {
        setNotes(prev => prev.filter(item => item.id !== id));
    }

    return <>
        <header className="px-[clamp(1rem,5vw,2rem)]">
            <Navbar
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                length={notes.length} />
        </header>
        <main className="px-[clamp(1rem,5vw,8rem)] mt-5 flex flex-col gap-5">
            <section className="flex items-center justify-center border border-gray-300 rounded p-5 ">
                <Form onAddNote={handleAddNote} />
            </section>
            <section>
                {filteredNotes.length > 0 ? (
                    <div className="grid gap-4 sm:grid-cols-2 mb-5">
                        {filteredNotes.map(note => (
                            <Card
                                key={note.id}
                                note={note}
                                onDelete={handleDltNote}
                            />
                        ))}
                    </div>
                ) : (
                    <p className="text-neutral-500 text-sm text-center py-6">
                        {normalizedQuery
                            ? `No notes found for "${searchQuery.trim()}"`
                            : "No note added yet. Add new from above"}
                    </p>
                )}
            </section>
        </main>
    </>
}

export default App 