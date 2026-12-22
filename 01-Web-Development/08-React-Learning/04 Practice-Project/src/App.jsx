import { useCallback, useState } from "react";
import { useLocalStorage } from "./hooks/useLocalStorage.js";
import { HomePage } from "./Pages/HomePage.jsx";
import { SavedJobsPage } from "./pages/SavedJobsPage.jsx";

export default function App() {
    const [activePage, setActivePage] = useState("jobs");
    const [savedIds, setSavedIds] = useLocalStorage("devjobs-saved-ids", []);

    const handleToggleSave = useCallback(
        (jobId) => {
            setSavedIds(prev =>
                prev.includes(jobId)
                    ? prev.filter(id => id !== jobId)
                    : [...prev, jobId]
            );
        },
        [setSavedIds]
    );

    const handleNavigate = useCallback(page => {
        setActivePage(page);
        window.scrollTo({ top: 0, behavior: "smooth" });
    }, [])

    if (activePage === 'saved') return (
        <SavedJobsPage
            onNavigate={handleNavigate}
            savedIds={savedIds}
            onToggleSave={handleToggleSave}
        />
    );

    return (
        <HomePage
            onNavigate={handleNavigate}
            savedIds={savedIds}
            onToggleSave={handleToggleSave}
        />
    );
}