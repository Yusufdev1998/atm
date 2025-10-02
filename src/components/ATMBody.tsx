import { memo, useMemo } from "react";
import ATMScreen from "./ATMScreen";
import ButtonGroup from "./ButtonGroup";
import styles from "./ATMBody.module.css";
import type { ATMBodyProps } from "../types";
import { ButtonSide } from "../types";

const ATMBody = memo(({ actions, headerContent, activeCard }: ATMBodyProps) => {
  // Memoize actions array to prevent unnecessary re-renders
  const safeActions = useMemo(() => actions ?? [], [actions]);

  return (
    <div className={styles.body}>
      <div className={styles.main}>
        <ButtonGroup side={ButtonSide.LEFT} actions={safeActions} />
        <ATMScreen
          actions={actions}
          headerContent={headerContent}
          activeCard={activeCard}
        />
        <ButtonGroup side={ButtonSide.RIGHT} actions={safeActions} />
      </div>
    </div>
  );
});

ATMBody.displayName = "ATMBody";

export default ATMBody;
