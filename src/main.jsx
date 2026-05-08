import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { GoalProvider } from "./context/GoalContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <GoalProvider>
    <App />
  </GoalProvider>
);
