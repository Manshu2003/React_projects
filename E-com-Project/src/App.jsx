// import { RouterContextProvider, createBrowserRouter } from "react-router-dom";
import { Outlet } from "react-router-dom";
import "./App.css";
import NavBar from "./component/NavBar";
// import Home from "./component/Home";

function App() {
  return (
    <>
      <NavBar />
      <Outlet />
    </>
  );
}

export default App;
