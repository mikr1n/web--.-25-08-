import { Link } from "react-router-dom";
import PostDate from "./PostDate.jsx";

export default function PostList({ posts, onDelete, withLinks = false }) {
  if (posts.length === 0) return <p>Постов пока нет.</p>;

  return (
    <ul className="post-list">
      {posts.map((post) => (
        <li key={post.id}>
          <article className="post">
            <h2>
              {withLinks ? <Link to={"posts/" + post.id}>{post.title}</Link> : post.title}
            </h2>
            <PostDate date={post.date} />
            <p className="post-text">
              {withLinks && post.text.length > 180 ? post.text.slice(0, 180).trimEnd() + "…" : post.text}
            </p>
            <button type="button" onClick={() => onDelete(post.id)}>Удалить</button>
          </article>
        </li>
      ))}
    </ul>
  );
}
