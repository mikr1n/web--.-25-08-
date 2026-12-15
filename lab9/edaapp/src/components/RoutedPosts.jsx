import { useDispatch, useSelector } from "react-redux";
import { Link, NavLink, Outlet, useNavigate, useParams } from "react-router-dom";
import { addPost, deletePost } from "../actions/actions.jsx";
import PostDate from "./PostDate.jsx";
import PostForm from "./PostForm.jsx";
import PostList from "./PostList.jsx";

export function PostLayout() {
  return (
    <>
      <nav className="post-nav" aria-label="Страницы постов">
        <NavLink to="." end>Список постов</NavLink>
        <NavLink to="add">Добавить пост</NavLink>
      </nav>
      <Outlet />
    </>
  );
}

export function RoutedPostList() {
  const posts = useSelector((state) => state.posts.routed);
  const dispatch = useDispatch();

  return (
    <>
      <h1>Список постов</h1>
      <PostList posts={posts} onDelete={(id) => dispatch(deletePost("routed", id))} withLinks />
    </>
  );
}

export function AddPostPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  function publish(fields) {
    dispatch(addPost("routed", fields));
    navigate("/blog");
  }

  return (
    <>
      <h1>Добавить пост</h1>
      <PostForm onAdd={publish} />
    </>
  );
}

export function PostPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const post = useSelector((state) => state.posts.routed.find((item) => item.id === id));

  if (!post) {
    return (
      <>
        <h1>Пост не найден</h1>
        <Link to="/blog">К списку постов</Link>
      </>
    );
  }

  function removePost() {
    dispatch(deletePost("routed", id));
    navigate("/blog", { replace: true });
  }

  return (
    <article>
      <h1>{post.title}</h1>
      <PostDate date={post.date} />
      <p className="post-text">{post.text}</p>
      <div className="actions">
        <button type="button" onClick={removePost}>Удалить</button>
        <Link to="/blog">К списку постов</Link>
      </div>
    </article>
  );
}
