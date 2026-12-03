import styles from "./Post.module.css";
import { AiOutlineLike } from "react-icons/ai";
import { AiFillLike } from "react-icons/ai";
import { useContext } from "react";
import { PostsContext } from "../Store/PostsContext";
export default function Post({ post }) {
  const { likePost , DeletePost } = useContext(PostsContext);
  return (
    <>
      <div className={` ${styles.post}`}>
        <section className={`card `} style={{ maxWidth: "350px" }}>
          <span
            class="position-absolute top-0 start-100 translate-middle badge rounded-pill border border-bg theme-danger"
            onClick={()=>{DeletePost(post.id)}}
          >
            Delete
            <span class="visually-hidden">unread </span>
          </span>

          <div className="card-body">
            <h4 className="card-title">{post.title}</h4>
            <p className="card-text">{post.body}</p>
            {post.liked ? (
              <AiFillLike
                size={30}
                color="blue"
                onClick={() => {
                  likePost(post.id);
                }}
              />
            ) : (
              <AiOutlineLike
                size={30}
                onClick={() => {
                  likePost(post.id);
                }}
              />
            )}
          </div>
        </section>
      </div>
    </>
  );
}
