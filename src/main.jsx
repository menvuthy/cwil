import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import ScrollToTop from "./pages/components/ScrollToTop";
import PageTitle from "./pages/components/PageTitle";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <ScrollToTop />
        <PageTitle />
        <App />
      </BrowserRouter>
    </HelmetProvider>
  </StrictMode>,
);
