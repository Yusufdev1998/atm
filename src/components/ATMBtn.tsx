import { memo, useMemo } from "react";
import styles from "./ATMBtn.module.css";
import { ButtonSide } from "../types";

interface ATMBtnProps {
  side: ButtonSide;
  label: string;
  onClick: () => void;
}

const ATMBtn = memo(({ side, onClick }: ATMBtnProps) => {
  const patternSide = useMemo(
    () => (side === ButtonSide.LEFT ? ButtonSide.RIGHT : ButtonSide.LEFT),
    [side]
  );

  const buttonClassName = useMemo(
    () => `${styles.btn} ${styles[patternSide]}`,
    [patternSide]
  );

  return <button className={buttonClassName} onClick={onClick}></button>;
});

ATMBtn.displayName = "ATMBtn";

export default ATMBtn;
