import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { Provider } from "react-redux";
import { store } from "./Redux/store.js";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Collection from "./Components/Collection.jsx";
const router = createBrowserRouter([
  { path: "/", element: <App></App> },
  { path: "/saved", element: <Collection></Collection> },
]);
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router}></RouterProvider>
    </Provider>
  </StrictMode>,
);
