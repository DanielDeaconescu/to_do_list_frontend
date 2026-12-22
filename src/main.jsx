import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.js";
import { BrowserRouter } from "react-router-dom";
import { CsrfProvider } from "./contexts/CsrfContext.jsx";
import "./main.css";


createRoot(document.getElementById("root")).render(
  <StrictMode>
    <CsrfProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </CsrfProvider>
  </StrictMode>,
);
