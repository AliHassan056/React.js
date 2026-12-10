import { BsSend } from "react-icons/bs";
import styles from "./CreatePost.module.css";
import { useContext, useRef } from "react";
import { PostsContext } from "../Store/PostsContext";
export default function CreatePost() {
  const postTitle = useRef("");
  const postDescription = useRef("");
  const postTags = useRef("");

  const postsContext = useContext(PostsContext);

  const AddPost = postsContext.addPost;
  const handleCreatePost = (e) => {
    AddPost({
      title: postTitle.current.value,
      description: postDescription.current.value,
      tags: postTags.current.value,
    });
  };
  return (
    <>
      <center>
        <div className={styles.createPost}>
          <form onSubmit={handleCreatePost}>
            <h1>Create Post</h1>
            <div className="mb-3">
              <label htmlFor="exampleInputEmail1" className="form-label">
                Post Title
              </label>
              <input
                type="text"
                className="form-control"
                id="exampleInputEmail1"
                ref={postTitle}
                aria-describedby="emailHelp"
              />
            </div>
            <div className="mb-3">
              <label htmlFor="exampleInputPassword1" className="form-label">
                Post Description
              </label>
              <textarea
                type="description"
                className="form-control"
                id="exampleInputPassword1"
                ref={postDescription}
              />
            </div>
            <div className="mb-3">
              <label htmlFor="exampleInputEmail1" className="form-label">
                Post Tags
              </label>
              <input
                type="tags"
                className="form-control"
                id="exampleInputEmail1"
                aria-describedby="emailHelp"
                placeholder="Seperated by Comma"
                ref={postTags}
              />
            </div>
            <button
              type="submit"
              className={`btn-solid theme-primary ${styles.sendButton}`}
            >
              Post <BsSend size={20}></BsSend>
            </button>
          </form>
        </div>
      </center>
    </>
  );
}
