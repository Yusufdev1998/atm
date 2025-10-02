// Fake API service using localStorage
import type {
  User,
  Transaction,
  BalanceResponse,
  UserInfoResponse,
} from "../types";
import { TransactionType } from "../types";

class ATMAPI {
  private readonly STORAGE_KEY = "atm_user_data";
  private readonly DEFAULT_USER: User = {
    id: "1",
    name: "Peter Parker",
    pin: "1234",
    balance: 2500.0,
    transactions: [
      {
        id: "1",
        type: TransactionType.DEPOSIT,
        amount: 1000,
        timestamp: new Date().toISOString(),
        description: "Initial deposit",
      },
    ],
  };

  // Initialize user data if not exists
  private initializeUserData(): void {
    const existingData = localStorage.getItem(this.STORAGE_KEY);
    if (!existingData) {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.DEFAULT_USER));
    }
  }

  // Get user data from localStorage
  private getUserData(): User {
    this.initializeUserData();
    const data = localStorage.getItem(this.STORAGE_KEY);
    return data ? JSON.parse(data) : this.DEFAULT_USER;
  }

  // Save user data to localStorage
  private saveUserData(user: User): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(user));
  }

  // Validate PIN
  validatePIN(pin: string): boolean {
    const user = this.getUserData();
    return user.pin === pin;
  }

  // Get user balance
  getBalance(): number {
    const user = this.getUserData();
    return user.balance;
  }

  // Get user name
  getUserName(): string {
    const user = this.getUserData();
    return user.name;
  }

  // Deposit money
  deposit(amount: number): BalanceResponse {
    if (amount <= 0) {
      return { success: false, newBalance: 0, message: "Invalid amount" };
    }

    const user = this.getUserData();
    user.balance += amount;

    const transaction: Transaction = {
      id: Date.now().toString(),
      type: TransactionType.DEPOSIT,
      amount,
      timestamp: new Date().toISOString(),
      description: `Deposit: $${amount.toFixed(2)}`,
    };

    user.transactions.push(transaction);
    this.saveUserData(user);

    return {
      success: true,
      newBalance: user.balance,
      message: `Deposit successful. New balance: $${user.balance.toFixed(2)}`,
    };
  }

  // Withdraw money
  withdraw(amount: number): BalanceResponse {
    if (amount <= 0) {
      return { success: false, newBalance: 0, message: "Invalid amount" };
    }

    const user = this.getUserData();

    if (user.balance < amount) {
      return {
        success: false,
        newBalance: user.balance,
        message: "Insufficient funds",
      };
    }

    user.balance -= amount;

    const transaction: Transaction = {
      id: Date.now().toString(),
      type: TransactionType.WITHDRAWAL,
      amount,
      timestamp: new Date().toISOString(),
      description: `Withdrawal: $${amount.toFixed(2)}`,
    };

    user.transactions.push(transaction);
    this.saveUserData(user);

    return {
      success: true,
      newBalance: user.balance,
      message: `Withdrawal successful. New balance: $${user.balance.toFixed(
        2
      )}`,
    };
  }

  // Get transaction history
  getTransactionHistory(): Transaction[] {
    const user = this.getUserData();
    return user.transactions.sort(
      (a, b) =>
        new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );
  }

  // Change PIN
  changePIN(
    oldPin: string,
    newPin: string
  ): { success: boolean; message: string } {
    const user = this.getUserData();

    if (user.pin !== oldPin) {
      return { success: false, message: "Current PIN is incorrect" };
    }

    if (newPin.length !== 4 || !/^\d{4}$/.test(newPin)) {
      return { success: false, message: "PIN must be 4 digits" };
    }

    user.pin = newPin;
    this.saveUserData(user);

    return { success: true, message: "PIN changed successfully" };
  }

  // Reset user data (for testing)
  resetUserData(): void {
    localStorage.removeItem(this.STORAGE_KEY);
    this.initializeUserData();
  }

  // Get user info
  getUserInfo(): UserInfoResponse {
    const user = this.getUserData();
    return {
      name: user.name,
      balance: user.balance,
      transactionCount: user.transactions.length,
    };
  }
}

// Export singleton instance
export const atmAPI = new ATMAPI();
