import { useRef, useEffect, useState, useCallback, useMemo } from "react";
import ATM from "../layout/ATM";
import { useATM } from "../context/ATMContext";
import { Page, CardType as CardTypeEnum } from "../types";
import { atmAPI } from "../services/atmAPI";

const PIN = () => {
  const inputRef = useRef<HTMLInputElement>(null);
  const { setCurrentPage, setIsLoading, setLoadingMessage, setActiveCard } =
    useATM();
  const [pin, setPin] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  // Memoize card options to prevent unnecessary recalculations
  const cardOptions = useMemo(
    () => [
      CardTypeEnum.STAR,
      CardTypeEnum.PULSE,
      CardTypeEnum.MEASTRO,
      CardTypeEnum.MASTERCARD,
      CardTypeEnum.PLUS,
      CardTypeEnum.VISA,
    ],
    []
  );

  // Function to randomly select a card
  const selectRandomCard = useCallback(() => {
    const randomIndex = Math.floor(Math.random() * cardOptions.length);
    setActiveCard(cardOptions[randomIndex]);
  }, [cardOptions, setActiveCard]);

  useEffect(() => {
    // Auto-focus the input when component mounts
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  const handleCancel = useCallback(() => {
    setActiveCard(null); // Clear active card when canceling
    setCurrentPage(Page.WELCOME);
  }, [setActiveCard, setCurrentPage]);

  const handleBackspace = useCallback(() => {
    setPin((prev) => prev.slice(0, -1));
    setErrorMessage(""); // Clear error when user modifies PIN
    // Refocus the input after backspace
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  const handleEnter = useCallback(() => {
    if (pin.length === 4) {
      // Randomly highlight a card when PIN is submitted
      selectRandomCard();

      setIsLoading(true);
      setLoadingMessage("Validating PIN...");

      // Simulate API delay
      setTimeout(() => {
        const isValid = atmAPI.validatePIN(pin);
        if (isValid) {
          setLoadingMessage("Access granted...");
          setTimeout(() => {
            setIsLoading(false);
            setCurrentPage(Page.HOME);
          }, 1000);
        } else {
          setLoadingMessage("Access denied");
          setTimeout(() => {
            setIsLoading(false);
            setErrorMessage("Invalid PIN. Please try again.");
            setPin(""); // Clear PIN on error
            setActiveCard(null); // Clear active card on error
            if (inputRef.current) {
              inputRef.current.focus();
            }
          }, 1500);
        }
      }, 1500);
    }
  }, [
    pin,
    selectRandomCard,
    setIsLoading,
    setLoadingMessage,
    setCurrentPage,
    setActiveCard,
  ]);

  const actions = useMemo(
    () => [
      {
        left: "Cancel",
        onLeftClick: handleCancel,
        right: "Enter",
        onRightClick: handleEnter,
      },
      {
        right: "Backspace",
        onRightClick: handleBackspace,
      },
    ],
    [handleCancel, handleEnter, handleBackspace]
  );

  const handleKeyPress = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Backspace") {
        handleBackspace();
      } else if (e.key === "Enter") {
        handleEnter();
      } else if (e.key === "Escape") {
        handleCancel();
      }
    },
    [handleBackspace, handleEnter, handleCancel]
  );

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      // Only allow numeric input and max 4 characters
      const value = e.target.value.replace(/[^0-9]/g, "").slice(0, 4);
      setPin(value);
      setErrorMessage(""); // Clear error when user types
    },
    []
  );

  const inputStyle = useMemo(
    () => ({
      fontSize: "1.2rem",
      padding: "0.5rem",
      textAlign: "center" as const,
      letterSpacing: "0.5rem",
      border: errorMessage ? "2px solid #ff4444" : "2px solid #333",
      borderRadius: "4px",
      width: "200px",
      outline: "none",
    }),
    [errorMessage]
  );

  const errorStyle = useMemo(
    () => ({
      marginTop: "0.5rem",
      color: "#ff4444",
      fontSize: "0.9rem",
    }),
    []
  );

  const headerContent = useMemo(
    () => (
      <div style={{ marginTop: "0.5rem", textAlign: "center" }}>
        <h2>Enter Your PIN</h2>
        <div style={{ marginTop: "1rem" }}>
          <input
            ref={inputRef}
            type="password"
            placeholder="PIN"
            value={pin}
            onChange={handleInputChange}
            onKeyDown={handleKeyPress}
            style={inputStyle}
          />
        </div>
        {errorMessage && <div style={errorStyle}>{errorMessage}</div>}
      </div>
    ),
    [
      pin,
      errorMessage,
      handleInputChange,
      handleKeyPress,
      inputStyle,
      errorStyle,
    ]
  );

  return <ATM actions={actions} headerContent={headerContent} />;
};

export default PIN;
