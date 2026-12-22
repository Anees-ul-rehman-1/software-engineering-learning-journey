import { createRoot } from 'react-dom/client';
import { StrictMode } from 'react';
import { App } from './App.jsx';
import { ThemeProvider } from './Components/ThemeContext.jsx';

const root = createRoot(document.getElementById("root"));

root.render(
  <StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </StrictMode>
)