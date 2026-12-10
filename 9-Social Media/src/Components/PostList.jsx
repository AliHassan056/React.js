import Post from "./Post";
import { PostsContext } from "../Store/PostsContext";
import { useContext } from "react";
import styles from "./PostList.module.css";
import { useEffect } from "react";
import { useState } from "react";
import LoadingSpinner from "./LoadingSpinner";
export default function PostList() {
  const PostsList = useContext(PostsContext);
  const posts = PostsList.postList;
  const addPosts = PostsList.addPosts;

  const [fetching, setFetching] = useState(false);
  useEffect(() => {
    setFetching(true)
    const controller = new AbortController();
    const signal = controller.signal;
    fetch("https://jsonplaceholder.typicode.com/posts", {signal})
      .then((res) => res.json())
      .then(data => {
        addPosts(data);
        setFetching(false);
      });

    return () => {
      console.log('Cleaning up UseEffect')
      controller.abort();
    }

  }, [])

  return (
    <>
      <h1 className={styles.postText}>Posts</h1>
      <div className={styles.postListDiv}>
        {fetching && <LoadingSpinner />}

        {posts.map((post) => {
          return <Post key={crypto.randomUUID()} post={post} />;
        })}
      </div>
    </>
  );
}
