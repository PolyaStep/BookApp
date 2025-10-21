import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

import "@ionic/react/css/core.css";
import { setupIonicReact } from "@ionic/react";
import { AuthProvider } from "./context/AuthContext";
setupIonicReact();

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </React.StrictMode>
);
