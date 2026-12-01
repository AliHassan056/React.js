import styles from './AppName.module.css';

function AppName({ appName }) {
  return <>
    <h1 className={styles.appName}>{appName}</h1>
  </>
}

export default AppName;
