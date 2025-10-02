export enum TransactionType {
  DEPOSIT = "deposit",
  WITHDRAWAL = "withdrawal",
  BALANCE_CHECK = "balance_check",
}

export enum Page {
  WELCOME = "welcome",
  PIN = "pin",
  HOME = "home",
  BALANCE = "balance",
  WITHDRAW = "withdraw",
  DEPOSIT = "deposit",
}

export enum CardType {
  STAR = "star",
  PULSE = "pulse",
  MEASTRO = "meastro",
  MASTERCARD = "mastercard",
  PLUS = "plus",
  VISA = "visa",
}

export enum ButtonSide {
  LEFT = "left",
  RIGHT = "right",
}

// User and Transaction related types
export interface User {
  id: string;
  name: string;
  pin: string;
  balance: number;
  transactions: Transaction[];
}

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  timestamp: string;
  description: string;
}

export interface ATMContextType {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
  loadingMessage: string;
  setLoadingMessage: (message: string) => void;
  activeCard: CardType | null;
  setActiveCard: (card: CardType | null) => void;
}

// Component prop types
export interface Action {
  left?: string;
  onLeftClick?: () => void;
  right?: string;
  onRightClick?: () => void;
}

export interface ButtonGroupProps {
  side: ButtonSide;
  actions?: Action[];
}

export interface ATMBodyProps {
  actions?: Action[];
  headerContent: React.ReactNode;
  activeCard?: CardType | null;
}

export interface ScreenContentProps {
  actions?: Action[];
  headerContent: React.ReactNode;
}

export interface ATMScreenProps {
  actions?: Action[];
  headerContent: React.ReactNode;
  activeCard?: CardType | null;
}

export interface ATMProps {
  actions?: Action[];
  headerContent: React.ReactNode;
}

export interface ATMProviderProps {
  children: React.ReactNode;
}

// API response types
export interface APIResponse {
  success: boolean;
  message: string;
}

export interface BalanceResponse extends APIResponse {
  newBalance: number;
}

export interface UserInfoResponse {
  name: string;
  balance: number;
  transactionCount: number;
}
