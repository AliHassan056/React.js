import { useReducer } from "react";
export function useCounter() {
  function reducer(state, action) {
    switch (action.type) {
      case 'Increment':
        return state + 1;

      case 'Decrement':
        return state - 1;

      default:
        return state;
    }
  }

  const [currentState, dispatch] = useReducer(reducer, 0);

  return {currentState , dispatch}
}
