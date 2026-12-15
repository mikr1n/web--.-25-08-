import { useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import PostForm from "./PostForm.jsx";
import PostList from "./PostList.jsx";

function AppComponent() {
  const [posts, setPosts] = useState([]);
  const nextId = useRef(1);

  function addPost(fields) {
    const post = { ...fields, id: nextId.current++, date: new Date().toISOString() };
    setPosts((current) => [post, ...current]);
  }

  function deletePost(id) {
    setPosts((current) => current.filter((post) => post.id !== id));
  }

  return (
    <main>
      <h1>Посты</h1>
      <h2>Добавить пост</h2>
      <PostForm onAdd={addPost} />
      <h2>Список постов</h2>
      <PostList posts={posts} onDelete={deletePost} />
    </main>
  );
}

createRoot(document.getElementById("root")).render(<AppComponent />);
