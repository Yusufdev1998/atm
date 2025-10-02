import { memo, useMemo } from "react";
import styles from "./CreditCards.module.css";
import type { CardType } from "../types";
import { CardType as CardTypeEnum } from "../types";

interface CreditCardsProps {
  activeCard?: CardType | null;
}

const CreditCards = memo(({ activeCard }: CreditCardsProps) => {
  // Memoize card configurations to prevent unnecessary recalculations
  const cardConfigs = useMemo(
    () => [
      { type: CardTypeEnum.STAR, style: styles.star },
      { type: CardTypeEnum.PULSE, style: styles.pulse },
      { type: CardTypeEnum.MEASTRO, style: styles.meastro },
      { type: CardTypeEnum.MASTERCARD, style: styles.mastercard },
      { type: CardTypeEnum.PLUS, style: styles.plus },
      { type: CardTypeEnum.VISA, style: styles.visa },
    ],
    []
  );

  // Memoize card elements to prevent unnecessary re-renders
  const cardElements = useMemo(
    () =>
      cardConfigs.map((config, index) => (
        <div
          key={index}
          className={`${styles.card} ${config.style} ${
            activeCard === config.type ? styles.active : ""
          }`}
        ></div>
      )),
    [cardConfigs, activeCard]
  );

  return <div className={styles.cards}>{cardElements}</div>;
});

CreditCards.displayName = "CreditCards";

export default CreditCards;
