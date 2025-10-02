import { useState, useEffect, useCallback, useMemo } from "react";
import ATM from "../layout/ATM";
import { useATM } from "../context/ATMContext";
import { Page } from "../types";
import { atmAPI } from "../services/atmAPI";

const Balance = () => {
  const { setCurrentPage, setIsLoading, setLoadingMessage } = useATM();
  const [balance, setBalance] = useState(0);

  useEffect(() => {
    // Load balance data
    setIsLoading(true);
    setLoadingMessage("Retrieving account information...");

    setTimeout(() => {
      const currentBalance = atmAPI.getBalance();
      setBalance(currentBalance);
      setIsLoading(false);
    }, 2000);
  }, [setIsLoading, setLoadingMessage]);

  const handleBack = useCallback(() => {
    setCurrentPage(Page.HOME);
  }, [setCurrentPage]);

  const handlePrint = useCallback(() => {
    setIsLoading(true);
    setLoadingMessage("Printing receipt...");

    setTimeout(() => {
      setIsLoading(false);
      alert("Receipt printed successfully!");
    }, 1500);
  }, [setIsLoading, setLoadingMessage]);

  const actions = useMemo(
    () => [
      {
        left: "Back",
        onLeftClick: handleBack,
        right: "Print",
        onRightClick: handlePrint,
      },
    ],
    [handleBack, handlePrint]
  );

  const headerContent = useMemo(
    () => (
      <div style={{ marginTop: "0.2rem", textAlign: "center" }}>
        <h2 style={{ fontSize: "1.2rem", margin: "0.5rem 0" }}>Balance</h2>
        <div style={{ marginTop: "1rem" }}>
          <div
            style={{
              fontSize: "1.8rem",
              fontWeight: "bold",
              color: "white",
            }}
          >
            ${balance.toFixed(2)}
          </div>
        </div>
      </div>
    ),
    [balance]
  );

  return <ATM actions={actions} headerContent={headerContent} />;
};

export default Balance;
