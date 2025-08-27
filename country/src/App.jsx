import Header from "../Components/Header";
import "./App.css";
import { Outlet } from "react-router";
import { Them } from "./Contexts/ThemContext";

function App() {
  return (
    <Them.Provider value="kunal22">
      <Header />
      <Outlet />
    </Them.Provider>
  );
}

export default App;
