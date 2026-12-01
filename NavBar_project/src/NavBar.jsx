import { useState } from "react";
import { AiOutlineMenuFold, AiOutlineClose } from "react-icons/ai";
import { FiShoppingCart, FiUser } from "react-icons/fi";

function NavBar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "/home" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Contact", href: "/contact" },
    { name: "Help", href: "/help" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-slate-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <a
          href="/home"
          className="text-2xl font-bold tracking-wide text-amber-400"
        >
          Logo
        </a>

        {/* Desktop Links (768px se badi screen par dikhenge) */}
        <div className="hidden md:flex items-center gap-8 text-base font-medium">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="hover:text-amber-400 transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Right Icons */}
        <div className="flex items-center gap-5 text-2xl">
          <button
            className="hover:text-amber-400 transition-colors"
            title="Cart"
          >
            <FiShoppingCart />
          </button>
          <button
            className="hover:text-amber-400 transition-colors"
            title="Profile"
          >
            <FiUser />
          </button>

          {/* Hamburger Button (Sirf mobile par dikhega) */}
          <button
            onClick={() => setIsOpen(true)}
            className="md:hidden text-3xl hover:text-amber-400 transition-colors"
            aria-label="Open Menu"
          >
            <AiOutlineMenuFold />
          </button>
        </div>
      </div>

      {/* Dark Backdrop Overlay (Mobile drawer khulne par) */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/60 z-40 md:hidden"
        />
      )}

      {/* Mobile Slide-in Drawer (Sirf mobile par aur toggle hone par dikhega) */}
      <div
        className={`fixed top-0 left-0 h-screen w-72 max-w-[80vw] bg-slate-900 border-r border-slate-800 p-6 flex flex-col justify-between z-50 transform transition-transform duration-300 ease-in-out md:hidden ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div>
          {/* Drawer Header */}
          <div className="flex justify-between items-center pb-5 border-b border-slate-800">
            <span className="text-xl font-bold text-amber-400">Logo</span>
            <button
              onClick={() => setIsOpen(false)}
              className="text-2xl p-1.5 rounded-lg hover:bg-slate-800 transition-colors"
              aria-label="Close Menu"
            >
              <AiOutlineClose />
            </button>
          </div>

          {/* Mobile Links */}
          <div className="flex flex-col gap-2 mt-6 text-lg font-medium">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="px-4 py-2.5 rounded-lg hover:bg-slate-800 hover:text-amber-400 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom CTA Button */}
        <a
          href="/login"
          className="w-full text-center py-2.5 bg-amber-500 text-slate-950 font-semibold rounded-lg hover:bg-amber-400 transition-colors"
        >
          Login
        </a>
      </div>
    </nav>
  );
}

export default NavBar;
