import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { useAuth } from "../context/AuthContext.jsx";

const navItems = [
  { label: "Home", to: "/" },
  { label: "Dashboard", to: "/dashboard", protected: true },
  { label: "Remedies", to: "/remedies", protected: true },
  { label: "Chatbot", to: "/chatbot", protected: true },
  { label: "Recommendations", to: "/recommendations", protected: true },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const renderLink = (item) => (
    <NavLink
      key={item.to}
      to={item.to}
      onClick={() => setOpen(false)}
      className={({ isActive }) =>
        `px-3 py-2 rounded-full text-sm font-medium transition ${
          isActive
            ? "bg-ayurveda-forest text-white"
            : "text-ayurveda-dark hover:bg-white/60"
        }`
      }
    >
      {item.label}
    </NavLink>
  );

  return (
    <header className="bg-ayurveda-sand/95 backdrop-blur supports-[backdrop-filter]:bg-ayurveda-sand/80 border-b border-ayurveda-moss/20 sticky top-0 z-50">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link
          to="/"
          className="flex items-center gap-3 font-display text-xl text-ayurveda-forest"
        >
          <img src="/leaf.svg" alt="" className="h-8 w-8" />
          AnnapurnaAI
        </Link>

        <nav className="hidden items-center gap-2 md:flex">
          {navItems
            .filter((item) => !item.protected || user)
            .map((item) => renderLink(item))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <>
              <span className="text-sm text-ayurveda-dark/80">
                Namaste, <span className="font-semibold">{user.name}</span>
              </span>
              <button
                onClick={handleLogout}
                className="rounded-full border border-ayurveda-forest px-4 py-2 text-sm font-medium text-ayurveda-forest transition hover:bg-ayurveda-forest hover:text-white"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-full border border-ayurveda-forest px-4 py-2 text-sm font-medium text-ayurveda-forest transition hover:bg-ayurveda-forest hover:text-white"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="rounded-full bg-ayurveda-forest px-4 py-2 text-sm font-medium text-white transition hover:bg-ayurveda-dark"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>

        <button
          className="rounded-full border border-ayurveda-forest p-2 text-ayurveda-forest md:hidden"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation"
        >
          {open ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-ayurveda-moss/20 bg-ayurveda-sand md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-4">
            {navItems
              .filter((item) => !item.protected || user)
              .map((item) => renderLink(item))}
            {user ? (
              <button
                onClick={handleLogout}
                className="rounded-full bg-ayurveda-forest px-4 py-2 text-sm font-medium text-white"
              >
                Logout
              </button>
            ) : (
              <>
                <Link
                  to="/login"
                  className="rounded-full border border-ayurveda-forest px-4 py-2 text-center text-sm font-medium text-ayurveda-forest"
                  onClick={() => setOpen(false)}
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="rounded-full bg-ayurveda-forest px-4 py-2 text-center text-sm font-medium text-white"
                  onClick={() => setOpen(false)}
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
