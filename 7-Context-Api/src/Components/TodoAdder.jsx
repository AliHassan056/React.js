import { useRef } from "react";
import { useContext } from "react";
import { todoItemsContext } from "../store/todoItems";
function TodoAdder({ getNewTask }) {
  const taskName = useRef("");
  const todoContextObj = useContext(todoItemsContext);
  const addNewTask  = todoContextObj.addNewTask;
  return (
    <>
      <div>
        <input type="text" placeholder="Task" ref={taskName} />
      </div>

      <div>
        <button
          onClick={() => {
            if (taskName.current.value) {
              addNewTask(taskName.current.value);
              taskName.current.value = "";
            }
          }}
        >
          Add
        </button>
      </div>
    </>
  );
}

export default TodoAdder;
