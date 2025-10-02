import { memo } from "react";
import CreditCards from "./CreditCards";
import ScreenContent from "./ScreenContent";
import SystemsImg from "../assets/systems.png";
import StickerGraf from "../assets/sticker_graf.png";
import styles from "./ATMScreen.module.css";
import type { ATMScreenProps } from "../types";

const ATMScreen = memo(
  ({ actions, headerContent, activeCard }: ATMScreenProps) => {
    return (
      <div className={styles.screen}>
        <CreditCards activeCard={activeCard} />
        <ScreenContent actions={actions} headerContent={headerContent} />
        <div className={styles.systems}>
          <img src={SystemsImg} alt="Systems" />
        </div>
        <img
          className={styles.stickerGraf}
          src={StickerGraf}
          alt="Sticker Graf"
        />
      </div>
    );
  }
);

ATMScreen.displayName = "ATMScreen";

export default ATMScreen;
