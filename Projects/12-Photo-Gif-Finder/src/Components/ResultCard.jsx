import React from "react";
import { FaRegHeart } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import {
  setCount,
  addtoSaved,
  removefromSaved,
} from "../Redux/features/collectionSlice";
const ResultCard = ({ item }) => {
  const { saved } = useSelector((store) => store.collection);
  const isLiked = saved[item.title]?.isLiked;
  const dispatch = useDispatch();
  const handleCollection = () => {
    if (isLiked) {
      dispatch(setCount(-1));
      
    } else{
        dispatch(setCount())
        dispatch(addtoSaved(item));
    }
  };

  const handleRemove = () => {
    dispatch(removefromSaved(item));
  };

  return (
    <div className="m-5 p-10">
      <div className="relative w-100 h-60 overflow-hidden rounded-lg">
        <button
          onClick={handleCollection}
          className="absolute top-2 right-2 z-10 bg-black/40 p-2 rounded-full hover:bg-black/60"
        >
          {isLiked ? (
            <a onClick={handleRemove}>
              <FaHeart />{" "}
            </a>
          ) : (
            <FaRegHeart color="white" size={18} />
          )}
        </button>

        <img
          src={item.thumbnail}
          alt={item.title}
          className="w-full h-full object-cover block"
        />

        <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-black/80 to-transparent p-3 pt-10 flex items-center justify-between gap-3">
          <p className="text-white font-semibold truncate">{item.title}</p>
          <a
            target="_blank"
            rel="noopener noreferrer"
            href={item.link}
            className="shrink-0 bg-blue-700 text-amber-50 rounded px-4 py-1 text-sm"
          >
            Save
          </a>
        </div>
      </div>
    </div>
  );
};

export default ResultCard;
