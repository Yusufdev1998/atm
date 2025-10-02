import { memo, useMemo } from "react";
import styles from "./ATM.module.css";
import ATMHeader from "../components/ATMHeader";
import ATMBody from "../components/ATMBody";
import Preloader from "../components/Preloader";
import { useATM } from "../context/ATMContext";
import type { ATMProps } from "../types";

const ATM = memo(({ actions, headerContent }: ATMProps) => {
  const { isLoading, loadingMessage, activeCard } = useATM();

  // Memoize the header content to prevent unnecessary re-renders
  const memoizedHeaderContent = useMemo(
    () => (isLoading ? <Preloader message={loadingMessage} /> : headerContent),
    [isLoading, loadingMessage, headerContent]
  );

  return (
    <div className={styles.container}>
      <div className={styles.atm}>
        <ATMHeader />
        <ATMBody
          actions={actions}
          headerContent={memoizedHeaderContent}
          activeCard={activeCard}
        />
      </div>
    </div>
  );
});

ATM.displayName = "ATM";

export default ATM;
