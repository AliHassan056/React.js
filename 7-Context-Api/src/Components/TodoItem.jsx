import styles from "./TodoItem.module.css";
import { todoItemsContext } from "../store/todoItems";
import { useContext } from "react";
function TodoItem({ itemName }) {
  return (
    <>
      <div className={styles.TodoItem}>
        <h1>{itemName}</h1>
      </div>
    </>
  );
}

export default TodoItem;
