import "bootstrap/dist/css/bootstrap.min.css";
import Header from "./Components/Header";
import Footer from "./Components/Footer";

import CreatePost from "./Components/CreatePost";
import PostList from "./Components/PostList";
import PostsContextProvider from "./Store/PostsContext";
import "./App.css";
import { useEffect, useState } from "react";

export default function App() {
  const [selectedTab, setSelectedTab] = useState("Home");
  const [previousTab, setPreviousTab] = useState("Home");

  return (
    <>
      <PostsContextProvider>
        <div className="appContainer">
          <div className="Content">
            <Header
              selectedTab={selectedTab}
              setSelectedTab={setSelectedTab}
              previousTab={previousTab}
              setPreviousTab={setPreviousTab}
            ></Header>
            {selectedTab === "Home" ? (
              <PostList selectedTab={selectedTab}></PostList>
            ) : (
              <CreatePost selectedTab={selectedTab}></CreatePost>
            )}

            <Footer></Footer>
          </div>
        </div>
      </PostsContextProvider>
    </>
  );
}
