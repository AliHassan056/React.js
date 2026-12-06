import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setActiveTab } from "../Redux/features/searchSlice";

const Tabs = () => {
  const tabs = ["Photos", "GIFS"];
  const dispatch = useDispatch();
  const activeTab = useSelector((state) => state.search.activeTab);
  return (
    <div>
      {tabs.map((tab, idx) => (
        <button
          onClick={() => {
            dispatch(setActiveTab(tab));
          }}
          key={idx}
          className={`${activeTab === tab ? "bg-blue-700" : "bg-gray-500 hover:bg-gray-700"} 
  text-amber-50 px-10 py-1 m-3 rounded-md
  transition-transform duration-100 active:scale-95`}
        >
          {tab}
        </button>
      ))}

      
    </div>
  );
};

export default Tabs;
