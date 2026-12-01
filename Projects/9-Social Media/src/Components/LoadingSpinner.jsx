import styles from './LoadingSpinner.module.css';
import { ClipLoader } from "react-spinners";
function LoadingSpinner() {
  return <>


    <div className={styles.LoadingSpinner}>
      <ClipLoader color="#36d7b7" size={150} />
    </div>
  </>
}

export default LoadingSpinner;
