
import styles from "./CartProduct.module.css";
import { useDispatch } from "react-redux";
import { setItemsCount , addItem  , removeItem} from "../redux/features/cart";

const CartProduct = ({ product }) => {
  const dispatch = useDispatch();
  const handleCart = () => {
    dispatch(setItemsCount(-1))
    dispatch(removeItem(product))
  };
  return (
    <section className="card h-100 shadow-sm" style={{margin:"10px"}}>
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
          Remove Product
        </a>
      </div>
    </section>
  );
};

export default CartProduct;
