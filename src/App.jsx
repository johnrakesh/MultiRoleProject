import { useContext } from "react";
import { AppContext } from "./context/AppContext";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";

const App = () => {
  const { user } = useContext(AppContext);

  return <>{user ? <Dashboard /> : <Login />}</>;
};

export default App;