import { useDispatch, useSelector } from "react-redux";
import { addPost, deletePost } from "../actions/actions.jsx";
import PostForm from "./PostForm.jsx";
import PostList from "./PostList.jsx";

export default function AppComponent() {
  const posts = useSelector((state) => state.posts.inline);
  const dispatch = useDispatch();

  return (
    <>
      <h1>Посты</h1>
      <PostForm onAdd={(fields) => dispatch(addPost("inline", fields))} />
      <PostList posts={posts} onDelete={(id) => dispatch(deletePost("inline", id))} />
    </>
  );
}
