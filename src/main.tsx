import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import "./global.css";
import { styleGuide } from "./styleGuide";

function applyStyleGuideTokens() {
  const root = document.documentElement;
  root.style.setProperty("--color-primary", styleGuide.colors.primary);
  root.style.setProperty("--color-secondary", styleGuide.colors.secondary);
}

applyStyleGuideTokens();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
