/* Однофайловый запуск React без сборки: используется при открытии index.html. */
const { useEffect, useRef, useState } = React;
const html = htm.bind(React.createElement);

const previewFilters = [
  { id: "all", name: "Все" },
  { id: "active", name: "Активные" },
  { id: "completed", name: "Выполненные" },
];

function previewId() {
  return globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function PreviewForm({ addTask }) {
  const [name, setName] = useState("");
  const inputRef = useRef(null);

  function submit(event) {
    event.preventDefault();
    const value = name.trim();
    if (!value) {
      inputRef.current?.focus();
      return;
    }
    addTask(value);
    setName("");
    inputRef.current?.focus();
  }

  return html`
    <form className="add-form" onSubmit=${submit}>
      <label className="sr-only" htmlFor="new-todo-input">Новая задача</label>
      <input ref=${inputRef} id="new-todo-input" type="text" name="text" value=${name}
        onInput=${(event) => setName(event.currentTarget.value)} autoComplete="off" maxLength="140"
        placeholder="Например, подготовить отчёт" aria-describedby="form-hint" />
      <button className="add-button" type="submit" aria-label="Добавить задачу">
        <span aria-hidden="true">＋</span><span>Добавить</span>
      </button>
      <p className="form-hint" id="form-hint">Нажмите Enter, чтобы добавить задачу</p>
    </form>
  `;
}

function PreviewFilter({ name, selected, onSelect }) {
  return html`<button type="button" className=${`filter-button ${selected ? "is-selected" : ""}`}
    aria-pressed=${selected} onClick=${onSelect}>${name}</button>`;
}

function PreviewTodo({ task, toggleTask, deleteTask, editTask }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(task.name);
  const fieldRef = useRef(null);
  const editButtonRef = useRef(null);

  useEffect(() => {
    if (editing) fieldRef.current?.focus();
    else if (editButtonRef.current) editButtonRef.current.focus();
  }, [editing]);

  function save(event) {
    event.preventDefault();
    const value = draft.trim();
    if (!value) {
      fieldRef.current?.focus();
      return;
    }
    editTask(task.id, value);
    setEditing(false);
  }

  function cancel() {
    setDraft(task.name);
    setEditing(false);
  }

  function keyDown(event) {
    if (event.key === "Escape") cancel();
  }

  return html`
    <li className=${`task-card ${task.completed ? "is-complete" : ""}`}>
      ${editing ? html`
        <form className="edit-form" onSubmit=${save}>
          <label className="sr-only" htmlFor=${`edit-${task.id}`}>Новое название: ${task.name}</label>
          <input ref=${fieldRef} id=${`edit-${task.id}`} type="text" value=${draft} maxLength="140"
            onInput=${(event) => setDraft(event.currentTarget.value)} onKeyDown=${keyDown} />
          <div className="task-actions">
            <button className="icon-button save-button" type="submit" aria-label=${`Сохранить задачу «${task.name}»`} title="Сохранить">✓</button>
            <button className="icon-button" type="button" onClick=${cancel} aria-label=${`Отменить редактирование задачи «${task.name}»`} title="Отмена">↶</button>
          </div>
        </form>
      ` : html`
        <div className="task-main">
          <input className="task-checkbox" id=${`task-${task.id}`} type="checkbox" checked=${task.completed}
            onChange=${() => toggleTask(task.id)} aria-label=${`${task.completed ? "Вернуть в активные" : "Отметить выполненной"}: ${task.name}`} />
          <label className="task-name" htmlFor=${`task-${task.id}`}>${task.name}</label>
        </div>
        <div className="task-actions">
          <button ref=${editButtonRef} className="icon-button" type="button" onClick=${() => { setDraft(task.name); setEditing(true); }}
            aria-label=${`Изменить задачу «${task.name}»`} title="Изменить">✎</button>
          <button className="icon-button delete-button" type="button" onClick=${() => deleteTask(task.id)}
            aria-label=${`Удалить задачу «${task.name}»`} title="Удалить">×</button>
        </div>
      `}
    </li>
  `;
}

function PreviewApp() {
  const [tasks, setTasks] = useState([
    { id: "todo-1", name: "Составить план на день", completed: true },
    { id: "todo-2", name: "Подготовить лабораторную работу", completed: false },
    { id: "todo-3", name: "Сделать перерыв и прогуляться", completed: false },
  ]);
  const [filter, setFilter] = useState("all");
  const [announcement, setAnnouncement] = useState("");
  const headingRef = useRef(null);
  const previousCount = useRef(tasks.length);

  useEffect(() => {
    if (tasks.length < previousCount.current) headingRef.current?.focus();
    previousCount.current = tasks.length;
  }, [tasks.length]);

  const activeCount = tasks.filter((task) => !task.completed).length;
  const completedCount = tasks.length - activeCount;
  const visibleTasks = tasks.filter((task) => filter === "all" || (filter === "active" ? !task.completed : task.completed));

  function addTask(name) {
    setTasks((current) => [...current, { id: previewId(), name, completed: false }]);
    setAnnouncement(`Добавлена задача: ${name}`);
  }

  function toggleTask(id) {
    const currentTask = tasks.find((task) => task.id === id);
    setTasks((current) => current.map((task) => task.id === id ? { ...task, completed: !task.completed } : task));
    if (currentTask) setAnnouncement(`${currentTask.name}: ${currentTask.completed ? "снова активна" : "выполнена"}`);
  }

  function deleteTask(id) {
    setTasks((current) => current.filter((task) => task.id !== id));
    setAnnouncement("Задача удалена.");
  }

  function editTask(id, name) {
    setTasks((current) => current.map((task) => task.id === id ? { ...task, name } : task));
    setAnnouncement(`Название задачи изменено: ${name}`);
  }

  return html`
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Планер — наверх"><span className="brand-mark" aria-hidden="true">✓</span><span>планер</span></a>
        <span className="topbar-note">пространство для ваших дел</span>
      </header>
      <section className="todo-panel" id="top" aria-labelledby="page-title">
        <div className="panel-heading">
          <div><p className="eyebrow">Мой список</p><h1 id="page-title">Задачи на день<span className="title-dot">.</span></h1>
            <p className="subtitle">Записывайте важное, отмечайте сделанное и двигайтесь в своём ритме.</p></div>
          <div className="progress-badge" aria-label=${`Выполнено задач: ${completedCount} из ${tasks.length}`}>
            <span className="progress-number">${String(completedCount).padStart(2, "0")}</span><span className="progress-label">готово</span>
          </div>
        </div>
        <${PreviewForm} addTask=${addTask} />
        <div className="list-toolbar">
          <div className="list-title-wrap"><h2 id="list-title" tabIndex="-1" ref=${headingRef}>Ваш план</h2><span className="task-count">${activeCount} активных</span></div>
          <div className="filters" role="group" aria-label="Фильтр задач">
            ${previewFilters.map((item) => html`<${PreviewFilter} key=${item.id} name=${item.name} selected=${filter === item.id} onSelect=${() => setFilter(item.id)} />`)}
          </div>
        </div>
        <div className="task-region">
          ${visibleTasks.length ? html`
            <ul className="task-list" role="list" aria-labelledby="list-title">
              ${visibleTasks.map((task) => html`<${PreviewTodo} key=${task.id} task=${task} toggleTask=${toggleTask} deleteTask=${deleteTask} editTask=${editTask} />`)}
            </ul>
          ` : html`<div className="empty-state"><span className="empty-icon" aria-hidden="true">✳</span><h3>Задач в этом фильтре нет</h3><p>Выберите другой фильтр или добавьте задачу.</p></div>`}
        </div>
        <footer className="panel-footer"><span><span className="footer-check" aria-hidden="true">✓</span> Отмечайте готовые дела галочкой</span><span>Всего задач: ${tasks.length}</span></footer>
      </section>
      <p className="page-caption">Небольшие шаги тоже ведут вперёд.</p>
      <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">${announcement}</p>
    </main>
  `;
}

ReactDOM.createRoot(document.getElementById("root")).render(React.createElement(PreviewApp));
