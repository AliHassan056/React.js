import { createContext, useState } from "react";

export const moviesContext = createContext([]);

export default function MovieContextProvider({ children }) {
  const [searchedMovie, setSearchedMovie] = useState("");
  return (
    <moviesContext.Provider value={[searchedMovie, setSearchedMovie]}>
      {children}
    </moviesContext.Provider>
  );
}
