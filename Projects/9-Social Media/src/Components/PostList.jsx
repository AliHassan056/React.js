import Post from "./Post";
import { PostsContext } from "../Store/PostsContext";
import { useContext } from "react";
import styles from "./PostList.module.css";
export default function PostList() {
  const PostsList = useContext(PostsContext);
  const posts = PostsList.postList;
  return (
    <>
      <h1 className={styles.postText}>Posts</h1>
      <div className={styles.postListDiv}>
        {posts.map((post, index) => {
          return <Post key={post.id} post={post}></Post>;
        })}
      </div>
    </>
  );
}
