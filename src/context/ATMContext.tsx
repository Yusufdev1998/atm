import React, { createContext, useContext, useState, useMemo } from "react";
import type { CardType, ATMContextType, ATMProviderProps } from "../types";
import { Page } from "../types";

const ATMContext = createContext<ATMContextType | null>(null);

export const useATM = () => {
  const context = useContext(ATMContext);
  if (context === null) {
    throw new Error("useATM must be used within an ATMProvider");
  }
  return context;
};

export const ATMProvider: React.FC<ATMProviderProps> = ({ children }) => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.WELCOME);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState("Processing...");
  const [activeCard, setActiveCard] = useState<CardType | null>(null);

  // Memoize the context value to prevent unnecessary re-renders
  const contextValue = useMemo(
    () => ({
      currentPage,
      setCurrentPage,
      isLoading,
      setIsLoading,
      loadingMessage,
      setLoadingMessage,
      activeCard,
      setActiveCard,
    }),
    [currentPage, isLoading, loadingMessage, activeCard]
  );

  return (
    <ATMContext.Provider value={contextValue}>{children}</ATMContext.Provider>
  );
};
