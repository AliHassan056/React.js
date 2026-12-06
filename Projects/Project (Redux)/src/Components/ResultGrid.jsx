import React, { useEffect } from "react";
import { FaRegHeart } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";
import {
  setLoading,
  setActiveTab,
  setError,
  setResult,
} from "../Redux/features/searchSlice";
import { useDispatch, useSelector } from "react-redux";
import { getGIFS, getImage } from "../api/mediaApi";
import ResultCard from "./ResultCard";
const ResultGrid = () => {
  const dispatch = useDispatch();
  const { activeTab, loading, result, error, query } = useSelector(
    (store) => store.search,
  );

  useEffect(() => {
    query;
    dispatch(setLoading());
    let data;
    async function getData() {
      if (activeTab == "Photos") {
        const response = await getImage(query || "Random");
        response;
        data = response.data.results.map((item) => {
          return {
            id: item.id,
            title: item.alt_description,
            thumbnail: item.urls.thumb,
            link: item.links.download,
            type: "Photo",
            isLiked: false,
          };
        });
      } else if (activeTab == "GIFS") {
        const response = await getGIFS(query);
        response;

        data = response.data.data.data.map((item) => {
          return {
            id: item.id,
            title: item.title,
            thumbnail: item.file.hd.gif.url,
            link: item.file.hd.gif.url,
            type: "GIF",
            isLiked: false,
          };
        });
      }
      data;
      dispatch(setResult(data));
    }

    getData();
  }, [query, activeTab]);

  return (
    <>
      <div className="flex flex-wrap gap-5  ">
        {loading ? (
          <div className="w-full text-center p-19">Loading ...</div>
        ) : (
          result.map((item) => <ResultCard key={item.id} item={item} />)
        )}
      </div>
    </>
  );
};

export default ResultGrid;
