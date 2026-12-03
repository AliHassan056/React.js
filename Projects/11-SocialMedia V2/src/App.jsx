import "bootstrap/dist/css/bootstrap.min.css";
import Header from "./Components/Header";
import PostList from "./Components/PostList";
import Post from "./Components/Post";
import PostsContextProvider from "./Store/PostsContext";
import { Outlet } from "react-router";
export default function App() {
  return (
    <>
      <PostsContextProvider>
        <Header></Header>
        <Outlet></Outlet>
      </PostsContextProvider>
    </>
  );
}
