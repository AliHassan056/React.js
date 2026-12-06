import React from "react";
import { getImage, getGIFS } from "./api/mediaApi";
import SearchBar from "./Components/SearchBar";
import Tabs from "./Components/Tabs";
import ResultGrid from "./Components/ResultGrid";
import Collection from "./Components/Collection";
const App = () => {
  return (
    <div className="h-full w-full bg-gray-950 text-white">
      <center>
        
        <SearchBar></SearchBar>

        <Tabs></Tabs>

        <ResultGrid></ResultGrid>
      </center>
    </div>
  );
};

export default App;
