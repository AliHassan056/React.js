import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setQuery } from "../Redux/features/searchSlice";
import { FaRegHeart } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function SearchBar() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [text, SetText] = useState("");
  const { count, isAdded } = useSelector((store) => store.collection);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    dispatch(setQuery(text));
  };
  return (
    <>
      <div>
        <a
          onClick={()=>navigate('/saved') }
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            padding: "8px 20px",
            margin: "8px",
            textDecoration: "none",
          }}
        >
          {isAdded ? <FaHeart /> : <FaRegHeart color="white" size={18} />}
          <span style={{ color: "white" }}>{count}</span>
        </a>
        <form onSubmit={handleFormSubmit}>
          <input
            onChange={(e) => {
              SetText(e.target.value);
            }}
            className="my-10 ml-10 mr-2 w-100 rounded-lg border border-gray-600 bg-gray-800 px-5 py-2 text-amber-50 placeholder-gray-400 outline-none focus:border-blue-500"
            type="text"
            value={text}
            placeholder="Search Anything ..."
          />
          <button className="my-10 mx-1 rounded-lg bg-blue-700 px-6 py-2 text-amber-50 hover:bg-blue-600 active:scale-95 transition-transform">
            Search
          </button>
        </form>
      </div>
    </>
  );
}

export default SearchBar;
