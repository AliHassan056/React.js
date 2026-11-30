import { useContext } from "react";
import { TodoContext } from "../Store/TodoContext";
import TodoItem from "./TodoItem.jsx";

function TodoContainer() {
  let contextObject = useContext(TodoContext);
  let TodoItems = contextObject.TodoItems;

  return (
    <>
      <center>
        {TodoItems.map((item) => {
          return <TodoItem item={item}></TodoItem>;
        })}
      </center>
    </>
  );
}

export default TodoContainer;
