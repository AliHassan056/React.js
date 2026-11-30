import { useReducer, useState } from "react";
import TodoAdder from "./Components/TodoAdder";
import { TodoContext } from "./Store/TodoContext";
import TodoContainer from "./Components/TodoContainer";
import styles from "./App.module.css";
function App() {
  const [TodoItems, dispatch] = useReducer(reducerFunction, []);

  function reducerFunction(state, action) {
    switch (action.type) {
      case "ADD_TODO":
        return [
          ...state,
          { todoValue: action.payload.todoValue, isCompleted: false },
        ];
      case "DELETE":
        return state.filter(
          (item) => item.todoValue != action.payload.todoValue,
        );
      case "COMPLETED":
        return state.map((item) => {
          return (item.todoValue === action.payload.todoValue
            ? { ...item, isCompleted: action.payload.isChecked }
            : item);
        });
    }
  }

  return (
    <>
      <TodoContext.Provider value={{ TodoItems, dispatch }}>
        <div className={styles.mainDiv}>
          <TodoAdder></TodoAdder>
          <TodoContainer></TodoContainer>
        </div>
      </TodoContext.Provider>
    </>
  );
}
export default App;
