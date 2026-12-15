import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { PrefsProvider } from "./lib/prefs";
import App from "./App";
import "./index.css";
import { consoleGreeting } from "./lib/consoleGreeting";

consoleGreeting();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <PrefsProvider>
      <App />
    </PrefsProvider>
  </StrictMode>,
);
