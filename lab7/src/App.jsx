import { useEffect, useRef, useState } from "react";
import { nanoid } from "nanoid";
import Form from "./components/Form.jsx";
import FilterButton from "./components/FilterButton.jsx";
import Todo from "./components/Todo.jsx";

const FILTER_MAP = {
  all: () => true,
  active: (task) => !task.completed,
  completed: (task) => task.completed,
};

const FILTERS = [
  { id: "all", label: "Все" },
  { id: "active", label: "Активные" },
  { id: "completed", label: "Выполненные" },
];

function usePrevious(value) {
  const ref = useRef(null);
  useEffect(() => {
    ref.current = value;
  });
  return ref.current;
}

function App({ tasks: initialTasks }) {
  const [tasks, setTasks] = useState(initialTasks);
  const [filter, setFilter] = useState("all");
  const [announcement, setAnnouncement] = useState("");
  const visibleTasks = tasks.filter(FILTER_MAP[filter]);
  const activeCount = tasks.filter((task) => !task.completed).length;
  const completedCount = tasks.length - activeCount;
  const listHeadingRef = useRef(null);
  const previousTaskCount = usePrevious(tasks.length);

  useEffect(() => {
    if (previousTaskCount !== null && tasks.length < previousTaskCount) {
      listHeadingRef.current?.focus();
    }
  }, [tasks.length, previousTaskCount]);

  function addTask(name) {
    const newTask = { id: `todo-${nanoid()}`, name, completed: false };
    setTasks((currentTasks) => [...currentTasks, newTask]);
    setAnnouncement(`Добавлена задача: ${name}`);
  }

  function toggleTaskCompleted(id) {
    const task = tasks.find((item) => item.id === id);
    setTasks((currentTasks) => currentTasks.map((item) =>
      item.id === id ? { ...item, completed: !item.completed } : item,
    ));
    if (task) setAnnouncement(`${task.name}: ${task.completed ? "снова активна" : "выполнена"}`);
  }

  function deleteTask(id) {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id));
    setAnnouncement("Задача удалена.");
  }

  function editTask(id, newName) {
    setTasks((currentTasks) => currentTasks.map((task) =>
      id === task.id ? { ...task, name: newName } : task,
    ));
    setAnnouncement(`Название задачи изменено: ${newName}`);
  }

  const taskList = visibleTasks.map((task) => (
    <Todo
      key={task.id}
      task={task}
      toggleTaskCompleted={toggleTaskCompleted}
      deleteTask={deleteTask}
      editTask={editTask}
    />
  ));

  const filterList = FILTERS.map((item) => (
    <FilterButton
      key={item.id}
      name={item.label}
      isPressed={item.id === filter}
      setFilter={() => setFilter(item.id)}
    />
  ));

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Планер — наверх">
          <span className="brand-mark" aria-hidden="true">✓</span>
          <span>планер</span>
        </a>
        <span className="topbar-note">пространство для ваших дел</span>
      </header>

      <section className="todo-panel" id="top" aria-labelledby="page-title">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">Мой список</p>
            <h1 id="page-title">Задачи на день<span className="title-dot">.</span></h1>
            <p className="subtitle">Записывайте важное, отмечайте сделанное и двигайтесь в своём ритме.</p>
          </div>
          <div className="progress-badge" aria-label={`Выполнено задач: ${completedCount} из ${tasks.length}`}>
            <span className="progress-number">{String(completedCount).padStart(2, "0")}</span>
            <span className="progress-label">готово</span>
          </div>
        </div>

        <Form addTask={addTask} />

        <div className="list-toolbar">
          <div className="list-title-wrap">
            <h2 id="list-title" tabIndex="-1" ref={listHeadingRef}>Ваш план</h2>
            <span className="task-count">{activeCount} активных</span>
          </div>
          <div className="filters" role="group" aria-label="Фильтр задач">
            {filterList}
          </div>
        </div>

        <div className="task-region">
          {taskList.length ? (
            <ul aria-labelledby="list-title" className="task-list" role="list">
              {taskList}
            </ul>
          ) : (
            <div className="empty-state">
              <span className="empty-icon" aria-hidden="true">✳</span>
              <h3>{filter === "all" ? "Пока задач нет" : "Задач в этом фильтре нет"}</h3>
              <p>{filter === "all" ? "Добавьте первую задачу выше — и план на день начнёт складываться." : "Выберите другой фильтр или измените статус задачи."}</p>
            </div>
          )}
        </div>

        <footer className="panel-footer">
          <span><span className="footer-check" aria-hidden="true">✓</span> Отмечайте готовые дела галочкой</span>
          <span>Всего задач: {tasks.length}</span>
        </footer>
      </section>

      <p className="page-caption">Небольшие шаги тоже ведут вперёд.</p>
      <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">{announcement}</p>
    </main>
  );
}

export default App;
