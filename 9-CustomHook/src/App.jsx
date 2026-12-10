import { useCounter } from "./CustomHooks/useCounter";


export default function App() {
  
  const {currentState, dispatch} = useCounter();
  return (
    <>
      <button onClick={() => dispatch({type:'Increment'})}>
        Increment
      </button>

      <button onClick={() => dispatch({ type: 'Decrement' })}>
        Decrement
      </button>

      <h1>{currentState}</h1>
    </>
  );
}
