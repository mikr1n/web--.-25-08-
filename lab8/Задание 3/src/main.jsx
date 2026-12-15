import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter, Link, NavLink, Route, Routes, useNavigate } from "react-router-dom";
import PostForm from "./PostForm.jsx";
import PostList from "./PostList.jsx";
import PostPage from "./PostPage.jsx";

const storageKey = "web-lab8-posts";

function readPosts() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
    if (!Array.isArray(saved)) return [];

    return saved.filter((post) =>
      post && typeof post.id === "string" && typeof post.title === "string"
      && typeof post.text === "string" && typeof post.date === "string"
      && Number.isFinite(Date.parse(post.date))
    );
  } catch {
    return [];
  }
}

function AddPostPage({ onAdd }) {
  const navigate = useNavigate();

  function publish(fields) {
    onAdd(fields);
    navigate("/");
  }

  return (
    <>
      <h1>Добавить пост</h1>
      <PostForm onAdd={publish} />
    </>
  );
}

function AppComponent() {
  const [posts, setPosts] = useState(readPosts);

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(posts));
    } catch {
      // При отключённом хранилище посты доступны до перезагрузки.
    }
  }, [posts]);

  function addPost(fields) {
    const id = Date.now() + "-" + Math.random().toString(36).slice(2, 8);
    const post = { ...fields, id, date: new Date().toISOString() };
    setPosts((current) => [post, ...current]);
  }

  function deletePost(id) {
    setPosts((current) => current.filter((post) => post.id !== id));
  }

  return (
    <main>
      <nav aria-label="Страницы постов">
        <NavLink to="/" end>Список постов</NavLink>
        <NavLink to="/add">Добавить пост</NavLink>
      </nav>
      <Routes>
        <Route path="/" element={
          <>
            <h1>Список постов</h1>
            <PostList posts={posts} onDelete={deletePost} />
          </>
        } />
        <Route path="/add" element={<AddPostPage onAdd={addPost} />} />
        <Route path="/posts/:id" element={<PostPage posts={posts} onDelete={deletePost} />} />
        <Route path="*" element={
          <>
            <h1>Страница не найдена</h1>
            <Link to="/">К списку постов</Link>
          </>
        } />
      </Routes>
    </main>
  );
}

createRoot(document.getElementById("root")).render(
  <HashRouter>
    <AppComponent />
  </HashRouter>,
);
