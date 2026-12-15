import { Link, useNavigate, useParams } from "react-router-dom";
import PostDate from "./PostDate.jsx";

export default function PostPage({ posts, onDelete }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = posts.find((item) => item.id === id);

  if (!post) {
    return (
      <>
        <h1>Пост не найден</h1>
        <Link to="/">К списку постов</Link>
      </>
    );
  }

  function deletePost() {
    onDelete(post.id);
    navigate("/", { replace: true });
  }

  return (
    <article>
      <h1>{post.title}</h1>
      <PostDate date={post.date} />
      <p className="post-text">{post.text}</p>
      <button type="button" onClick={deletePost}>Удалить</button>
    </article>
  );
}
