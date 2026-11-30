import { useContext } from "react";
import styles from "./TodoItem.module.css";
import { MdDeleteOutline } from "react-icons/md";
import { TodoContext } from "../Store/TodoContext";

function TodoItem({ item }) {
  console.log(item, "item");
  let contextObj = useContext(TodoContext);
  let removeTodo = contextObj.dispatch;
  let handleCheckboxContext = contextObj.dispatch;
  function handleCheckbox(e) {
    handleCheckboxContext({
      type: "COMPLETED",
      payload: {
        todoValue: item.todoValue,
        isChecked: e.target.checked,
      },
    });
  }
  const handleDeleteBtn = () => {
    removeTodo({
      type: "DELETE",
      payload: {
        todoValue: item.todoValue,
      },
    });
  };
  return (
    <>
      <div className={styles.parentDiv}>
        <input
          type="checkbox"
          name={item.todoValue}
          id={item.todoValue}
          onChange={handleCheckbox}
        />
        <p
          className={
            item.isCompleted ? styles.completedParagraph : styles.paragraph
          }
        >
          {item.todoValue}
        </p>
        <button className={styles.deleteBtn} onClick={handleDeleteBtn}>
          <MdDeleteOutline></MdDeleteOutline>
        </button>
      </div>
    </>
  );
}

export default TodoItem;
