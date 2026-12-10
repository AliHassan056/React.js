  import { useContext, useRef } from "react";
  import styles from "./CreatePost.module.css";
  import { IoIosSend } from "react-icons/io";
  import { PostsContext } from "../Store/PostsContext";
  import { Form, Navigate, redirect, useNavigate } from "react-router";
  export default function CreatePost() {
    const { AddPost } = useContext(PostsContext);
    const navigate = useNavigate();

    return (
      <>
        <center>
          <div className={styles.createPostWrapper}>
            <h1>Create Post</h1>
            <Form method="POST">
              <div className="mb-3">
                <label htmlFor="exampleInputEmail1" className="form-label">
                  Post Title
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="exampleInputEmail1"
                  name="postTitle"
                  aria-describedby="emailHelp"
                />
              </div>
              <div className="mb-3">
                <label htmlFor="exampleInputPassword1" className="form-label">
                  Post Description
                </label>
                <textarea
                  type="text"
                  className="form-control"
                  placeholder="Going to ...."
                  name="postBody"
                  style={{ height: "100px" }}
                  id="exampleInputPassword1"
                />
              </div>
              <div className="mb-3 form-field"></div>
              <button type="submit" className="btn-solid theme-primary">
                <IoIosSend />
              </button>
            </Form>
          </div>
        </center>
      </>
    );
  }

  export const createPostAction = async (data) => {
    const formData = await data.request.formData();
    const postData = Object.fromEntries(formData);
    console.log(postData);

    return redirect("/");
  };
