import { createStore } from "redux";
import rootReducer from "./reducer/index.jsx";

const storageKey = "web-lab9-posts";

function readRoutedPosts() {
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

let lastRoutedPosts = readRoutedPosts();
const store = createStore(rootReducer, { posts: { inline: [], routed: lastRoutedPosts } });

store.subscribe(() => {
  const routedPosts = store.getState().posts.routed;
  if (routedPosts === lastRoutedPosts) return;

  lastRoutedPosts = routedPosts;
  try {
    localStorage.setItem(storageKey, JSON.stringify(routedPosts));
  } catch {
    // При отключённом хранилище записи остаются в Redux до перезагрузки.
  }
});

export default store;
