import { memo } from "react";
import styles from "./Preloader.module.css";

interface PreloaderProps {
  message?: string;
}

const Preloader = memo(({ message = "Processing..." }: PreloaderProps) => {
  return (
    <div className={styles.preloader}>
      <div className={styles.spinner}></div>
      <div className={styles.message}>{message}</div>
    </div>
  );
});

Preloader.displayName = "Preloader";

export default Preloader;
