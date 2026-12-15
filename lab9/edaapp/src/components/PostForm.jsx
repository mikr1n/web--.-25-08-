import { useState } from "react";

export default function PostForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  function submitPost(event) {
    event.preventDefault();
    const cleanTitle = title.trim();
    const cleanText = text.trim();

    if (!cleanTitle || !cleanText) {
      setError("Введите название и текст поста.");
      return;
    }

    onAdd({ title: cleanTitle, text: cleanText });
    setTitle("");
    setText("");
    setError("");
  }

  return (
    <form onSubmit={submitPost} noValidate aria-label="Добавление поста">
      <label>
        Название
        <input value={title} onChange={(event) => {
          setTitle(event.target.value);
          setError("");
        }} required />
      </label>
      <label>
        Текст
        <textarea value={text} onChange={(event) => {
          setText(event.target.value);
          setError("");
        }} rows="4" required />
      </label>
      {error && <p className="error" role="alert">{error}</p>}
      <button type="submit">Опубликовать</button>
    </form>
  );
}
