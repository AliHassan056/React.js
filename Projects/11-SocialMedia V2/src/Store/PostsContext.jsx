import { createContext, useEffect, useReducer } from "react";

const INITIAL_POSTS = [];
export const PostsContext = createContext(INITIAL_POSTS);

const PostsContextProvider = ({ children }) => {
  const reducerFunction = (state, action) => {
    switch (action.type) {
      case "ADD_POST":
        return [...state, action.payload.post].reverse();

      case "ADD_POSTS":
        return [...state, ...action.payload.posts].reverse();

      case "LIKE_POST":
        return state.map((post) => {
          return post.id === action.payload.postId
            ? { ...post, liked: true }
            : post;
        });

      case "DELETE_POST":
        return state.filter((post) => {
          return post.id != action.payload.postId;
        });
      default:
        return state;
    }
  };
  const [posts, dispatch] = useReducer(reducerFunction, INITIAL_POSTS);
  const AddPost = (post) => {
    dispatch({
      type: "ADD_POST",
      payload: {
        post: { ...post, liked: false },
      },
    });
  };

  const AddPosts = (posts) => {
    const updatedPosts = posts.map((post) => {
      return { ...post, liked: false };
    });

    console.log("update", updatedPosts);
    dispatch({
      type: "ADD_POSTS",
      payload: {
        posts: updatedPosts,
      },
    });
  };
  const DeletePost = (postId) => {
    dispatch({
      type: "DELETE_POST",
      payload: {
        postId: postId,
      },
    });
  };

  const likePost = (postId) => {
    dispatch({
      type: "LIKE_POST",
      payload: {
        postId: postId,
      },
    });
  };
    
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts/")
      .then((response) => response.json())
      .then((Bulkposts) => AddPosts(Bulkposts));
  }, []);
   
  return (
    <PostsContext.Provider
      value={{ posts, AddPost, DeletePost, AddPosts, likePost }}
    >
      {children}
    </PostsContext.Provider>
  );
};

export const postLoader = () => {
  return fetch("https://jsonplaceholder.typicode.com/posts/")
    .then((response) => response.json())
    .then((Bulkposts) => Bulkposts);
};
export default PostsContextProvider;
