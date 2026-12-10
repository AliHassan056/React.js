import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { FaHeart } from "react-icons/fa";
import CollectionCard from "./CollectionCard";

const Collection = () => {
  const { count, saved } = useSelector((store) => store.collection);
  const items = Object.values(saved);

  return (
    <div className="min-h-screen px-6 py-8 bg-gray-950">
      <div className="flex flex-col items-center gap-6 mb-12">
        <div className="flex items-center gap-2 text-white text-lg">
          <FaHeart className="text-red-500" />
          Your Favourites : {count}
        </div>

        <Link to="/" className="bg-blue-700 text-amber-50 px-10 py-1.5 rounded">
          Home
        </Link>
      </div>

      {items.length === 0 ? (
        <p className="text-center text-white/60">No favourites yet</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 justify-items-center">
          {items.map((item) => (
            <CollectionCard key={item.title} item={item} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Collection;
