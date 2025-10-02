import { memo } from "react";
import ATMHeaderLogo from "../assets/atm_sign.png";
import Graffiti from "../assets/graffiti.png";
import styles from "./ATMHeader.module.css";

const ATMHeader = memo(() => {
  return (
    <div className={styles.header}>
      <img src={ATMHeaderLogo} alt="ATM Header Logo" />
      <img src={Graffiti} className={styles.graffiti} alt="Graffiti" />
    </div>
  );
});

ATMHeader.displayName = "ATMHeader";

export default ATMHeader;
