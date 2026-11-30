import { todoItemsContext } from "../store/todoItems";
import { useContext } from "react";
function WelcomeMessage() {
  const todoTasks = useContext(todoItemsContext);
  return <>{todoTasks.length === 0 && "کوئی کام کیا کرو"}</>;
}

export default WelcomeMessage;
