import { useContext, useRef } from "react";
import styles from "./CreatePost.module.css";
import { IoIosSend } from "react-icons/io";
import { PostsContext } from "../Store/PostsContext";
import { Navigate, useNavigate } from "react-router";
export default function CreatePost() {
  const postTitle = useRef();
  const postDescription = useRef();

  const { AddPost } = useContext(PostsContext);
  const navigate = useNavigate();
  const handleSubmit = (e) => {
    e.preventDefault();

    AddPost({
      title: postTitle.current.value,
      body: postDescription.current.value,
    });
    postTitle.current.value = "";
    postDescription.current.value = "";
    navigate("/");
  };
  return (
    <>
      <center>
        <div className={styles.createPostWrapper}>
          <h1>Create Post</h1>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="exampleInputEmail1" className="form-label">
                Post Title
              </label>
              <input
                type="text"
                className="form-control"
                id="exampleInputEmail1"
                aria-describedby="emailHelp"
                ref={postTitle}
              />
            </div>
            <div className="mb-3">
              <label htmlFor="exampleInputPassword1" className="form-label">
                Post Description
              </label>
              <textarea
                type="text"
                ref={postDescription}
                className="form-control"
                placeholder="Going to ...."
                style={{ height: "100px" }}
                id="exampleInputPassword1"
              />
            </div>
            <div className="mb-3 form-field"></div>
            <button type="submit" className="btn-solid theme-primary">
              <IoIosSend />
            </button>
          </form>
        </div>
      </center>
    </>
  );
}
