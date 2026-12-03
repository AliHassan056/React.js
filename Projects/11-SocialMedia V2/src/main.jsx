import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router";
import CreatePost from "./Components/CreatePost.jsx";
import PostList from "./Components/PostList.jsx";
const router = createBrowserRouter([
  {
    path: "/",  
    element: <App></App>,
    children: [
      { path: "/", element: <PostList></PostList> },
      { path: "/createPost", element: <CreatePost></CreatePost> },
    ],
  },
]);
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
);
