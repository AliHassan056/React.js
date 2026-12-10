import React, { useEffect, useState } from "react";
import styles from "./ProductGrid.module.css";
import { getProducts } from "../api/ProductsApi";
import data from "bootstrap/js/src/dom/data.js";
import Product from "./Product";
import { useDispatch, useSelector } from "react-redux";
import { setLoading, setResult } from "../redux/features/home";
import Loader from "./Loader";
const ProductGrid = () => {
  const [products, setProducts] = useState([]);
  const { isLoading } = useSelector((store) => store.home);
  const dispatch = useDispatch();
  console.log(isLoading);
  useEffect(function () {
    dispatch(setLoading());
    let data;
    const fetchProducts = async () => {
      data = await getProducts();
      data = data.map((item) => {
        return { title: item.title, thumbnail: item.thumbnail, rating: item.rating , description : item.description,  price : item.price ,  inCart: false };
      });
      dispatch(setResult(data));
      setProducts(data);
    };

    fetchProducts();
  }, []);

  return (
    <>
      <div className={styles.productGrid}>
        {isLoading ? (
          <div className={styles.loaderWrap}>
            <Loader />
          </div>
        ) : (
          products.map((product) => (
            <Product key={product.id} product={product} />
          ))
        )}
      </div>
    </>
  );
};

export default ProductGrid;
