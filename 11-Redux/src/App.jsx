import { useDispatch, useSelector } from "react-redux";
import {
  decrement,
  increment,
  incrementByAmount,
} from "./redux/features/counterSlice";
import { useRef } from "react";

function App() {
  const dispatch = useDispatch();
  const count = useSelector((state) => state.counter.count);
  const increaseRef = useRef();
  return (
    <>
      <div>
        <h1>{count}</h1>
        <button
          onClick={() => {
            dispatch(increment());
          }}
        >
          Increment
        </button>
        <button
          onClick={() => {
            dispatch(decrement());
          }}
        >
          Decremenet
        </button>
        <input type="text" ref={increaseRef} />
        <button
          onClick={() => {
            dispatch(incrementByAmount(increaseRef.current.value));
          }}
        >
          Increment by Amount
        </button>
      </div>
    </>
  );
}

export default App;
