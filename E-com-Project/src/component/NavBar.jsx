// import NavLinks from "./NavLinks";
import { NavLink } from "react-router-dom";

function NavBar() {
  return (
    <>
      <div className=" flex justify-center gap-10 bg-blue-400 p-5 text-black font-bold text-lg  ">
        <Menu to="/" title="Home" />
        <Menu to="/products" title="Products" />
      </div>
    </>
  );
}
const Menu = ({ to, title }) => {
  return (
    <NavLink
      className={({ isActive }) =>
        isActive ? "text-red-400 " : "hover:text-green-300"
      }
      to={to}
    >
      {title}
    </NavLink>
  );
};

export default NavBar;
