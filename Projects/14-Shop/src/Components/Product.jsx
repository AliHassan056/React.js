
import styles from "./Product.module.css";
import { useDispatch } from "react-redux";
import { setItemsCount , addItem } from "../redux/features/cart";

const Product = ({ product }) => {
  const dispatch = useDispatch();
  const handleCart = () => {
    dispatch(setItemsCount(1))
    dispatch(addItem(product))
  };
  return (
    <section className="card h-100 shadow-sm">
      <div className={styles.imgWrap}>
        <img src={product.thumbnail} className={styles.img} alt={product.title} />
      </div>

      <div className="card-body d-flex flex-column">
        <h5 className={`card-title ${styles.title}`}>{product.title}</h5>

        <div className="d-flex justify-content-between align-items-center mb-2">
          <h4 className="mb-0 text-primary">${product.price}</h4>
          <span className="badge  text-dark">★ {product.rating}</span>
        </div>

        <p className={`card-text ${styles.desc}`}>{product.description}</p>

        <a onClick={handleCart} className="btn btn-primary mt-auto">
          Add to Cart
        </a>
      </div>
    </section>
  );
};

export default Product;
