import { memo, useMemo, useCallback } from "react";
import ATMAction from "./ATMAction";
import styles from "./ScreenContent.module.css";
import type { ScreenContentProps } from "../types";

const ScreenContent = memo(({ actions, headerContent }: ScreenContentProps) => {
  // Memoize empty function to prevent unnecessary re-renders
  const emptyFunction = useCallback(() => {}, []);

  // Memoize action elements to prevent unnecessary re-renders
  const actionElements = useMemo(
    () =>
      actions?.map((action, index) => (
        <ATMAction
          key={index}
          leftLabel={action.left ?? ""}
          rightLabel={action.right ?? ""}
          onLeftClick={action.onLeftClick ?? emptyFunction}
          onRightClick={action.onRightClick ?? emptyFunction}
        />
      )),
    [actions, emptyFunction]
  );

  return (
    <div className={styles.content}>
      <div className={styles.header}>{headerContent}</div>
      <div className={styles.body}>{actionElements}</div>
    </div>
  );
});

ScreenContent.displayName = "ScreenContent";

export default ScreenContent;
