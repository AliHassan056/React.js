import { useReducer } from "react";
import styles from "./App.module.css";
export default function App() {
  const reducerFunction = (state, action) => {
    switch(action.type){
      case 'INCREMENT':
        return state+=1;
      case 'DECREMENT':
        return state > 0 ? state-1 : state;
      case 'RESET':
        return state=0;
    }
  
  };
  let initialValue = 0;
  const [state, dispatch] = useReducer(reducerFunction, initialValue);
  
  function HandleDispatch(e) {
    switch(e.target.name){
      case "Increment":
        dispatch({
          'type':'INCREMENT'
        })
        return
      case "Decrement":
        dispatch({
          'type':'DECREMENT'
        })
        return

      case "Reset":
        dispatch({
          'type':'RESET'
        })
        return
    }
  }
  return (
    <>
      <center>
        <div className={styles.ParentClass}>
        <h1 className={styles.h1}>Counter App</h1>
        <p className={styles.count}>Count : {state}</p>

        <div>
          <button className={styles.button} onClick={HandleDispatch} name="Increment">
            Increment
          </button>
          <button className={styles.button} onClick={HandleDispatch} name="Decrement">
            Decrement
          </button>
          <button className={styles.button} onClick={HandleDispatch} name="Reset">
            Reset
          </button>
        </div>
      </div>
      </center>
    </>
  );
}
