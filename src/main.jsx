import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import App from "./app/App.jsx";
import { AutomationProvider } from "./context/AutomationContext.jsx";
import { TranslationProvider } from "./context/TranslationContext.jsx";
import { store } from "./app/store.js";
import "./styles/global.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>
      <AutomationProvider>
        <TranslationProvider>
          <App />
        </TranslationProvider>
      </AutomationProvider>
    </Provider>
  </React.StrictMode>,
);
