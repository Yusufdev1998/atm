import { useCallback, useMemo } from "react";
import ATM from "../layout/ATM";
import { useATM } from "../context/ATMContext";
import { Page } from "../types";

const Welcome = () => {
  const { setCurrentPage, setIsLoading, setLoadingMessage } = useATM();

  const handleEnterPIN = useCallback(() => {
    setIsLoading(true);
    setLoadingMessage("Initializing ATM...");

    setTimeout(() => {
      setIsLoading(false);
      setCurrentPage(Page.PIN);
    }, 1500);
  }, [setIsLoading, setLoadingMessage, setCurrentPage]);

  const actions = useMemo(
    () => [
      {
        right: "Enter PIN",
        onRightClick: handleEnterPIN,
      },
    ],
    [handleEnterPIN]
  );

  const headerContent = useMemo(
    () => (
      <div style={{ marginTop: "0.5rem" }}>
        <h2>Welcome to the ATM</h2>
      </div>
    ),
    []
  );

  return <ATM actions={actions} headerContent={headerContent} />;
};

export default Welcome;
