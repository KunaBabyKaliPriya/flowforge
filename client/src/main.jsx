import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import App from "./App.jsx";
import { store } from "./store/index.js";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <BrowserRouter>
      <App />
      <Toaster position="top-right" toastOptions={{
        style: { background: "rgba(17,18,43,.95)", color: "#fff", border: "1px solid rgba(255,255,255,.1)", backdropFilter: "blur(10px)" }
      }} />
    </BrowserRouter>
  </Provider>
);
