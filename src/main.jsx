import React from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App.jsx";
import { PageLoadBoundary } from "./components/PageLoading.jsx";
import "./shadcn.css";
import "./interface.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <PageLoadBoundary><App /></PageLoadBoundary>
  </React.StrictMode>,
);
