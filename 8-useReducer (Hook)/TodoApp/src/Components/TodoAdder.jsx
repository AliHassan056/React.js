import { IoMdAdd } from "react-icons/io";
import styles from "./TodoAdder.module.css";
import { useContext, useRef } from "react";
import { TodoContext } from "../Store/TodoContext";

function TodoAdder() {
  const objContext = useContext(TodoContext);
  const AddTodo = objContext.dispatch;
  console.log(objContext);
  let todoInput = useRef("");
  const handleTodoInput = () => {
    if (
      todoInput.current.value &&
      !objContext.TodoItems.includes(todoInput.current.value)
    ) {
      AddTodo({
        type: "ADD_TODO",
        payload: {
          todoValue: todoInput.current.value,
        },
      });
      todoInput.current.value = "";
    } else {
      console.log("Error");
    }
  };
  return (
    <>
      <div className={styles.parentDiv}>
        <button className={styles.button} onClick={handleTodoInput}>
          <IoMdAdd></IoMdAdd>
        </button>
        <input
          type="text"
          placeholder="add todo"
          className={styles.input}
          ref={todoInput}
          
        />
      </div>
    </>
  );
}

export default TodoAdder;
