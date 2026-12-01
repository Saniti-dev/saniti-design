import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Specimen } from "./Specimen";
import "./styles.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Specimen />
  </StrictMode>,
);
