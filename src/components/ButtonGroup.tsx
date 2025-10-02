import { memo, useMemo, useCallback } from "react";
import ATMBtn from "./ATMBtn";
import styles from "./ButtonGroup.module.css";
import type { ButtonGroupProps } from "../types";
import { ButtonSide } from "../types";

const ButtonGroup = memo(({ side, actions }: ButtonGroupProps) => {
  // Memoize empty function to prevent unnecessary re-renders
  const emptyFunction = useCallback(() => {}, []);

  // Memoize buttons array to prevent unnecessary re-renders
  const buttons = useMemo(() => {
    const buttonArray = [];
    for (let i = 0; i < 4; i++) {
      const action = actions && actions[i];

      if (action) {
        buttonArray.push(
          <ATMBtn
            key={i}
            side={side}
            label={
              side === ButtonSide.LEFT ? action.left ?? "" : action.right ?? ""
            }
            onClick={
              side === ButtonSide.LEFT
                ? action.onLeftClick ?? emptyFunction
                : action.onRightClick ?? emptyFunction
            }
          />
        );
      } else {
        // Empty button for remaining slots
        buttonArray.push(
          <ATMBtn key={i} side={side} label="" onClick={emptyFunction} />
        );
      }
    }
    return buttonArray;
  }, [side, actions, emptyFunction]);

  const containerClassName = useMemo(
    () => `${styles.container} ${styles[side]}`,
    [side]
  );

  return <div className={containerClassName}>{buttons}</div>;
});

ButtonGroup.displayName = "ButtonGroup";

export default ButtonGroup;
