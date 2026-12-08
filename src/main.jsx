import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "@fontsource-variable/outfit";
import "@fontsource-variable/dm-sans";
import "lenis/dist/lenis.css";
import "./styles/global.css";
import "./styles/sections.css";
import App from "./App";

const root = document.getElementById("root");
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);
if (root.hasAttribute("data-prerendered")) hydrateRoot(root, app);
else createRoot(root).render(app);
