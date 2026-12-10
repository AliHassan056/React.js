import React from "react";
import { InfinitySpin } from "react-loader-spinner";
import styles from "./Loading.module.css";
const Loading = () => {
  return (
    <div className={styles.loadingDiv}>
      <InfinitySpin width="200" color="#4fa94d" />
    </div>
  );
};

export default Loading;
