import React from "react";
import { FaRegHeart } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import {
  setCount,
  addtoSaved,
  removefromSaved,
} from "../Redux/features/collectionSlice";
const CollectionCard = ({ item }) => {
  const { saved } = useSelector((store) => store.collection);
  const dispatch = useDispatch();
  const handleCollection = () => {
    dispatch(setCount());
    dispatch(addtoSaved(item));
  };
  const isLiked = saved[item.title]?.isLiked;

  const handleRemoveBtn = () => {
    dispatch(removefromSaved(item));
    dispatch(setCount(-1))
  };
  return (
    <div className="m-5 p-10">
      <div className="relative w-100 h-60 overflow-hidden rounded-lg">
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
            onClick={handleRemoveBtn}
            className="shrink-0 bg-blue-700 text-amber-50 rounded px-4 py-1 text-sm"
          >
            Remove
          </a>
        </div>
      </div>
    </div>
  );
};

export default CollectionCard;
