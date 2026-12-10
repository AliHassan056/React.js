import styles from "./Post.module.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { useContext } from "react";
import { MdDeleteOutline } from "react-icons/md";
import { PostsContext } from "../Store/PostsContext";
import { useEffect } from "react";
export default function Post({ post }) {
  const postsContext = useContext(PostsContext);
  const handleDeletePost = (postId) => {
    postsContext.deletePost(postId);
  };
  
  return (
    <>
      <div className={styles.postDiv}>
        <section className="card" style={{ width: "320px" }}>
          <div className="card-body">
            <h4 className="card-title">
              {post.title}
              <span
                onClick={() => {
                  handleDeletePost(post.id);
                }}
                className="position-absolute top-0 start-100 translate-middle badge rounded-pill border border-bg theme-danger"
              >
                <MdDeleteOutline />
                <span className="visually-hidden">unread messages</span>
              </span>
            </h4>
            <p className="card-text">{post.body}</p>
            <p className="card-text">
              <b>TAGS : </b>
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
