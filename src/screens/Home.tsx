import { useState, useEffect, useCallback, useMemo } from "react";
import ATM from "../layout/ATM";
import { useATM } from "../context/ATMContext";
import { Page } from "../types";
import { atmAPI } from "../services/atmAPI";

const Home = () => {
  const { setCurrentPage, setIsLoading, setLoadingMessage } = useATM();
  const [userInfo, setUserInfo] = useState({
    name: "",
    balance: 0,
    transactionCount: 0,
  });

  useEffect(() => {
    // Load user info when component mounts
    const info = atmAPI.getUserInfo();
    setUserInfo(info);
  }, []);

  const handleDeposit = useCallback(() => {
    setIsLoading(true);
    setLoadingMessage("Accessing deposit...");

    setTimeout(() => {
      setIsLoading(false);
      setCurrentPage(Page.DEPOSIT);
    }, 1500);
  }, [setIsLoading, setLoadingMessage, setCurrentPage]);

  const handleWithdraw = useCallback(() => {
    setIsLoading(true);
    setLoadingMessage("Accessing withdrawal...");

    setTimeout(() => {
      setIsLoading(false);
      setCurrentPage(Page.WITHDRAW);
    }, 1500);
  }, [setIsLoading, setLoadingMessage, setCurrentPage]);

  const handleBalance = useCallback(() => {
    setIsLoading(true);
    setLoadingMessage("Accessing account information...");

    setTimeout(() => {
      setIsLoading(false);
      setCurrentPage(Page.BALANCE);
    }, 1500);
  }, [setIsLoading, setLoadingMessage, setCurrentPage]);

  const handleReEnterPIN = useCallback(() => {
    setCurrentPage(Page.PIN);
  }, [setCurrentPage]);

  const handleExit = useCallback(() => {
    setCurrentPage(Page.WELCOME);
  }, [setCurrentPage]);

  const actions = useMemo(
    () => [
      {
        left: "Deposit",
        onLeftClick: handleDeposit,
        right: "Re-Enter PIN",
        onRightClick: handleReEnterPIN,
      },
      {
        left: "Withdraw",
        onLeftClick: handleWithdraw,
        right: "Balance",
        onRightClick: handleBalance,
      },
      {
        right: "Exit",
        onRightClick: handleExit,
      },
    ],
    [handleDeposit, handleReEnterPIN, handleWithdraw, handleBalance, handleExit]
  );

  const headerContent = useMemo(
    () => (
      <div style={{ marginTop: "1.5rem", textAlign: "center" }}>
        <p style={{ fontSize: "0.6rem", margin: "0.3rem 0" }}>
          Hi {userInfo.name}!
        </p>
        <p style={{ fontSize: "0.6rem", margin: "0.3rem 0" }}>
          Please make a choice...
        </p>
      </div>
    ),
    [userInfo.name]
  );

  return <ATM actions={actions} headerContent={headerContent} />;
};

export default Home;
