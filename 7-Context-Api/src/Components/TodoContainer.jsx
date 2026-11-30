import TodoItem from "./TodoItem";
import { useContext } from "react";
import { todoItemsContext } from "../store/todoItems";
function TaskContainer() {
  const todoTasksObj = useContext(todoItemsContext);
  const todoTasks = todoTasksObj.todoTasks;
  return (
    <>
      {todoTasks.map((task) => {
        return <TodoItem itemName={task}></TodoItem>;
      })}
    </>
  );
}

export default TaskContainer;
