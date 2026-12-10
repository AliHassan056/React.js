import { useContext, useEffect } from "react";
import Post from "./Post";
import { PostsContext } from "../Store/PostsContext";
import styles from "./PostList.module.css";
import { useLoaderData } from "react-router";
export default function PostList() {
  const { posts} = useContext(PostsContext);
  
  
  return (
    <>
      <div className={styles.postList}>
        {posts.map((post) => {
          return <Post key={crypto.randomUUID()} post={post}></Post>;
        })}
      </div>
    </>
  );
}
