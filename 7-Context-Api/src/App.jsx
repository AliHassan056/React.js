import TodoAdder from "./Components/TodoAdder.jsx";
import AppName from "./Components/AppName.jsx";
import WelcomeMessage from "./Components/WelcomeMessage.jsx";
import TodoContainer from "./Components/TodoContainer.jsx";
import { todoItemsContext } from "./store/todoItems.jsx";
import { useContext, useRef, useState , useReducer } from "react";

const todoItemsReducer =(action)=>{
  return [];
}
function App() {
  const [todoTasks, SetTodoTasks] = useState([]);
  
  const addNewTask = (newTask) => {
    const newTasks = [...todoTasks, newTask];
    SetTodoTasks(newTasks);
  };

  
  return (
    <todoItemsContext.Provider value={{todoTasks , addNewTask}}>
      <center>
        <AppName></AppName>
        <TodoAdder></TodoAdder>
        <WelcomeMessage></WelcomeMessage>
        <TodoContainer></TodoContainer>
      </center>
    </todoItemsContext.Provider>
  );
}

export default App;
