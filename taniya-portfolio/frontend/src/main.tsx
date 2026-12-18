import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, MemoryRouter } from "react-router-dom";
import App from "./App";
import "./index.css";

// VITE_PREVIEW is only used for the single-file preview (no URL routing there).
const Router = import.meta.env.VITE_PREVIEW ? MemoryRouter : BrowserRouter;
createRoot(document.getElementById("root")!).render(<React.StrictMode><Router><App /></Router></React.StrictMode>);
