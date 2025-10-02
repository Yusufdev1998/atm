import { memo, useMemo } from "react";
import styles from "./ATMAction.module.css";

interface ATMActionProps {
  leftLabel: string;
  rightLabel: string;
  onLeftClick: () => void;
  onRightClick: () => void;
}

const ATMAction = memo(
  ({ leftLabel, rightLabel, onLeftClick, onRightClick }: ATMActionProps) => {
    const actionClassName = useMemo(
      () => `${styles.action} ${leftLabel ? "" : styles.actionRight}`,
      [leftLabel]
    );

    return (
      <div className={actionClassName}>
        {leftLabel && (
          <div
            className={`${styles.item} ${styles.left} `}
            onClick={onLeftClick}
          >
            <div className={styles.pattern}></div>
            <div className={styles.leftText}>{leftLabel}</div>
          </div>
        )}
        {rightLabel && (
          <div
            className={`${styles.item} ${styles.right}`}
            onClick={onRightClick}
          >
            <div className={styles.rightText}>{rightLabel}</div>
            <div className={styles.pattern}></div>
          </div>
        )}
      </div>
    );
  }
);

ATMAction.displayName = "ATMAction";

export default ATMAction;
