import { memo, useMemo } from "react";
import { ATMProvider, useATM } from "./context/ATMContext";
import { Page } from "./types";
import Welcome from "./screens/Welcome";
import PIN from "./screens/PIN";
import Home from "./screens/Home";
import Balance from "./screens/Balance";
import Withdraw from "./screens/Withdraw";
import Deposit from "./screens/Deposit";

const AppContent = memo(() => {
  const { currentPage } = useATM();
  const ScreenComponent = useMemo(() => {
    switch (currentPage) {
      case Page.WELCOME:
        return <Welcome />;
      case Page.PIN:
        return <PIN />;
      case Page.HOME:
        return <Home />;
      case Page.BALANCE:
        return <Balance />;
      case Page.WITHDRAW:
        return <Withdraw />;
      case Page.DEPOSIT:
        return <Deposit />;
      default:
        return <Welcome />;
    }
  }, [currentPage]);

  return ScreenComponent;
});

AppContent.displayName = "AppContent";

function App() {
  return (
    <ATMProvider>
      <AppContent />
    </ATMProvider>
  );
}

export default App;
