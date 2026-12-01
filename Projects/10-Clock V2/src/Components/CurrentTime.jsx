import { useEffect } from 'react';
import styles from './CurrentTime.module.css';
import { useState } from 'react';
function CurrentTime() {
  const date = new Date();
  const [time , setTime]= useState(date)

  useEffect(() => {
    const IntervalId = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => {
      clearInterval(IntervalId)
    }
  })
  return <>
    <p className={styles.currentTime}>{ time.toLocaleTimeString()}</p>
  </>
}

export default CurrentTime;
