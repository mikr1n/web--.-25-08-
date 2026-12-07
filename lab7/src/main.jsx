import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

const STARTER_TASKS = [
  { id: "todo-1", name: "Составить план на день", completed: true },
  { id: "todo-2", name: "Подготовить лабораторную работу", completed: false },
  { id: "todo-3", name: "Сделать перерыв и прогуляться", completed: false },
];

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App tasks={STARTER_TASKS} />
  </React.StrictMode>,
);
