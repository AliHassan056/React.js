import styles from "./Loader.module.css";
import { Commet } from "react-loading-indicators";
const Loader = () => {
  return (
    <>
      <center>
        <div className={styles.loaderDiv}>
          <Commet color={["#32cd32", "#327fcd", "#cd32cd", "#cd8032"]} />
        </div>
      </center>
    </>
  );
};

export default Loader;
