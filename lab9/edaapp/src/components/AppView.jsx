import { Link, Navigate, NavLink, Route, Routes } from "react-router-dom";
import Purchases from "./Purchases.jsx";
import AppComponent from "./AppComponent.jsx";
import { AddPostPage, PostLayout, PostPage, RoutedPostList } from "./RoutedPosts.jsx";

export default function AppView() {
  return (
    <>
      <header>
        <p className="lab-title">Лабораторная работа № 9</p>
        <nav aria-label="Задания">
          <NavLink to="/product">Задание 1. Покупки</NavLink>
          <NavLink to="/posts">Задание 2. Посты</NavLink>
          <NavLink to="/blog">Задание 3. Страницы постов</NavLink>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Navigate to="/product" replace />} />
          <Route path="/product" element={<Purchases />} />
          <Route path="/product/add" element={<Navigate to="/product" replace />} />
          <Route path="/posts" element={<AppComponent />} />
          <Route path="/blog" element={<PostLayout />}>
            <Route index element={<RoutedPostList />} />
            <Route path="add" element={<AddPostPage />} />
            <Route path="posts/:id" element={<PostPage />} />
          </Route>
          <Route path="*" element={
            <>
              <h1>Страница не найдена</h1>
              <Link to="/product">К первому заданию</Link>
            </>
          } />
        </Routes>
      </main>
    </>
  );
}
