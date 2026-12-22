import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from './Components/ThemeContext.jsx';
import App from "./App";

const root = createRoot(document.getElementById("root"));
root.render(
    <BrowserRouter>
        <ThemeProvider>
            <StrictMode>
                <App />
            </StrictMode>
        </ThemeProvider>
    </BrowserRouter>
)
