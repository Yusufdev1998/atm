import { useState, useRef, useEffect, useCallback, useMemo } from "react";
import ATM from "../layout/ATM";
import { useATM } from "../context/ATMContext";
import { Page } from "../types";
import { atmAPI } from "../services/atmAPI";

const Withdraw = () => {
  const { setCurrentPage, setIsLoading, setLoadingMessage } = useATM();
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  const handleBack = useCallback(() => {
    setCurrentPage(Page.HOME);
  }, [setCurrentPage]);

  const handleClear = useCallback(() => {
    setAmount("");
    setMessage("");
    // Refocus the input after clearing
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  const handleEnter = useCallback(() => {
    const withdrawAmount = parseFloat(amount);

    if (!amount || isNaN(withdrawAmount) || withdrawAmount <= 0) {
      setMessage("Please enter a valid amount");
      return;
    }

    setIsLoading(true);
    setLoadingMessage("Processing withdrawal...");

    setTimeout(() => {
      const result = atmAPI.withdraw(withdrawAmount);
      setIsLoading(false);

      if (result.success) {
        setMessage(result.message);
        setTimeout(() => {
          setCurrentPage(Page.HOME);
        }, 2000);
      } else {
        setMessage(result.message);
      }
    }, 2000);
  }, [amount, setIsLoading, setLoadingMessage, setCurrentPage]);

  const handleKeyPress = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Enter") {
        handleEnter();
      } else if (e.key === "Escape") {
        handleBack();
      }
    },
    [handleEnter, handleBack]
  );

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value;
      if (value === "" || /^\d*\.?\d*$/.test(value)) {
        setAmount(value);
        setMessage("");
      }
    },
    []
  );

  const actions = useMemo(
    () => [
      {
        left: "Back",
        onLeftClick: handleBack,
        right: "Clear",
        onRightClick: handleClear,
      },
      {
        right: "Enter",
        onRightClick: handleEnter,
      },
    ],
    [handleBack, handleClear, handleEnter]
  );

  const inputStyle = useMemo(
    () => ({
      fontSize: "0.9rem",
      padding: "0.3rem",
      textAlign: "center" as const,
      border: "2px solid #333",
      borderRadius: "3px",
      width: "120px",
      outline: "none",
    }),
    []
  );

  const messageStyle = useMemo(
    () => ({
      marginTop: "0.4rem",
      padding: "0.2rem",
      backgroundColor: message.includes("successful") ? "#d4edda" : "#f8d7da",
      borderRadius: "3px",
      fontSize: "0.7rem",
      color: message.includes("successful") ? "#155724" : "#721c24",
    }),
    [message]
  );

  const headerContent = useMemo(
    () => (
      <div style={{ marginTop: "0.2rem", textAlign: "center" }}>
        <h2 style={{ fontSize: "1rem", margin: "0.3rem 0" }}>Withdraw</h2>
        <div style={{ marginTop: "0.8rem" }}>
          <input
            ref={inputRef}
            type="number"
            placeholder="0.00"
            value={amount}
            onChange={handleInputChange}
            onKeyDown={handleKeyPress}
            style={inputStyle}
          />
        </div>
        {message && <div style={messageStyle}>{message}</div>}
      </div>
    ),
    [
      amount,
      message,
      handleInputChange,
      handleKeyPress,
      inputStyle,
      messageStyle,
    ]
  );

  return <ATM actions={actions} headerContent={headerContent} />;
};

export default Withdraw;
