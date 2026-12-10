import React from "react";
import Header from "./Components/Header";
import MovieGrid from "./Components/MovieGrid";
import MovieContextProvider from "./Store/MoviesContext";

const App = () => {
  return (
    <>
      <MovieContextProvider>
        <Header></Header>
        <MovieGrid></MovieGrid>
        
      </MovieContextProvider>
    </>
  );
};

export default App;
