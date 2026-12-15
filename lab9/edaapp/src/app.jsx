import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { HashRouter } from "react-router-dom";
import AppView from "./components/AppView.jsx";
import store from "./store.jsx";

createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <HashRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <AppView />
    </HashRouter>
  </Provider>,
);
