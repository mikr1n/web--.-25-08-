import { useEffect, useRef, useState } from "react";

function usePrevious(value) {
  const ref = useRef(null);
  useEffect(() => {
    ref.current = value;
  });
  return ref.current;
}

function Todo({ task, toggleTaskCompleted, deleteTask, editTask }) {
  const [isEditing, setIsEditing] = useState(false);
  const [newName, setNewName] = useState(task.name);
  const editFieldRef = useRef(null);
  const editButtonRef = useRef(null);
  const wasEditing = usePrevious(isEditing);

  function startEditing() {
    setNewName(task.name);
    setIsEditing(true);
  }

  function cancelEditing() {
    setIsEditing(false);
    setNewName(task.name);
  }

  function handleSubmit(event) {
    event.preventDefault();
    const trimmedName = newName.trim();
    if (!trimmedName) {
      editFieldRef.current?.focus();
      return;
    }
    editTask(task.id, trimmedName);
    setIsEditing(false);
  }

  function handleKeyDown(event) {
    if (event.key === "Escape") cancelEditing();
  }

  useEffect(() => {
    if (!wasEditing && isEditing) {
      editFieldRef.current?.focus();
    } else if (wasEditing && !isEditing) {
      editButtonRef.current?.focus();
    }
  }, [wasEditing, isEditing]);

  const editingTemplate = (
    <form className="edit-form" onSubmit={handleSubmit}>
      <label className="sr-only" htmlFor={`edit-${task.id}`}>Новое название: {task.name}</label>
      <input
        id={`edit-${task.id}`}
        type="text"
        value={newName}
        maxLength={140}
        onChange={(event) => setNewName(event.target.value)}
        onKeyDown={handleKeyDown}
        ref={editFieldRef}
      />
      <div className="task-actions">
        <button className="icon-button save-button" type="submit" aria-label={`Сохранить задачу «${task.name}»`} title="Сохранить">✓</button>
        <button className="icon-button" type="button" onClick={cancelEditing} aria-label={`Отменить редактирование задачи «${task.name}»`} title="Отмена">↶</button>
      </div>
    </form>
  );

  const viewTemplate = (
    <>
      <div className="task-main">
        <input
          className="task-checkbox"
          id={`task-${task.id}`}
          type="checkbox"
          checked={task.completed}
          onChange={() => toggleTaskCompleted(task.id)}
          aria-label={`${task.completed ? "Вернуть в активные" : "Отметить выполненной"}: ${task.name}`}
        />
        <label className="task-name" htmlFor={`task-${task.id}`}>{task.name}</label>
      </div>
      <div className="task-actions">
        <button
          ref={editButtonRef}
          className="icon-button"
          type="button"
          onClick={startEditing}
          aria-label={`Изменить задачу «${task.name}»`}
          title="Изменить"
        >✎</button>
        <button
          className="icon-button delete-button"
          type="button"
          onClick={() => deleteTask(task.id)}
          aria-label={`Удалить задачу «${task.name}»`}
          title="Удалить"
        >×</button>
      </div>
    </>
  );

  return (
    <li className={`task-card ${task.completed ? "is-complete" : ""}`}>
      {isEditing ? editingTemplate : viewTemplate}
    </li>
  );
}

export default Todo;
