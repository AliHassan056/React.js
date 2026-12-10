import { createContext, useReducer } from "react";

export const PostsContext = createContext({
  postList: [],
  addPost: () => {},
  addPosts: () => {},
  deletePost: () => {},
});

const reducerFunction = (currentState, action) => {
  console.log(action);
  switch (action.type) {
    case "CREATE_POST":
      console.log([...currentState, action.payload]);
      return [...currentState, action.payload];

    case "CREATE_MULTIPLE_POSTS":
      console.log([...currentState, action.payload.posts]);
      console.log(currentState)
      return [...currentState, ...action.payload.posts];
    case "DELETE_POST":
      return currentState.filter((Post) => {
        return Post.id != action.payload.postId;
      });
  }
};

const PostsContextProvider = ({ children }) => {
  const postList = [];
  const [postListState, dispatch] = useReducer(reducerFunction, postList);

  const addPost = (postDetails) => {
    dispatch({
      type: "CREATE_POST",
      payload: { ...postDetails, id: crypto.randomUUID() },
    });
  };

  const addPosts = (posts) => {
    dispatch({
      type: "CREATE_MULTIPLE_POSTS",
      payload: {
        posts,
      },
    });
  };

  const deletePost = (postId) => {
    dispatch({
      type: "DELETE_POST",
      payload: {
        postId: postId,
      },
    });
  };

  return (
    <PostsContext.Provider
      value={{ postList: postListState, addPost, deletePost, addPosts }}
    >
      {children}
    </PostsContext.Provider>
  );
};

export default PostsContextProvider;
