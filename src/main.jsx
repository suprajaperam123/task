import React from "react";
import { BrowserRouter } from "react-router-dom";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { store } from "./app/store.js";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter
        future={{
          v7_relativeSplatPath: true,   // handles splat route changes
          v7_startTransition: true      // opts into startTransition early
        }}
      >
        <App />
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
);
