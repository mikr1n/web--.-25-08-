import { useState } from "react";

function Form({ addTask }) {
  const [name, setName] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) return;
    addTask(trimmedName);
    setName("");
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <label className="sr-only" htmlFor="new-todo-input">Новая задача</label>
      <input
        id="new-todo-input"
        name="text"
        type="text"
        autoComplete="off"
        maxLength={140}
        placeholder="Например, подготовить отчёт"
        value={name}
        onChange={(event) => setName(event.target.value)}
        aria-describedby="form-hint"
      />
      <button className="add-button" type="submit" aria-label="Добавить задачу">
        <span aria-hidden="true">＋</span><span>Добавить</span>
      </button>
      <p className="form-hint" id="form-hint">Нажмите Enter, чтобы добавить задачу</p>
    </form>
  );
}

export default Form;
