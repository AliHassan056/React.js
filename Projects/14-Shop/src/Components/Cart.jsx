import { useSelector } from "react-redux";
import CartProduct from "./CartProduct";
import styles from "./Cart.module.css";
function Cart() {
  const { items } = useSelector((store) => store.cart);
  console.log(items);
  return (
    <>
      <div className={styles.wrapperDiv}>
        <div className={styles.mainDiv}>
          {items.length !== 0 ? items.map((item) => {
            return <CartProduct product={item}></CartProduct>;
          }) : <h1 style={{color:'white'}}>No Products Added </h1>}
        </div>

        <div>
          <h1>Cart Products</h1>
          {items.map((item) => {
            return (
              <p>
                {item.title} : {item.price}
              </p>
            );
          })}
          <h3>
            Total Cost:{" "}
            ${Math.floor(
              items.reduce((sum, product) => {
                return sum + Number(product.price);
              }, 0),
            )}
          </h3>
        </div>
      </div>
    </>
  );
}

export default Cart;
