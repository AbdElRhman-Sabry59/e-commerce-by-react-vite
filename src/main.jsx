import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import ContextData from "./components/header/context/ContextData";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter basename="/e-commerce-by-react-vite">
      <ContextData>
        <App />
      </ContextData>
    </BrowserRouter>
  </React.StrictMode>
);