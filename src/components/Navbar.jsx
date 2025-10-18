import React from "react";
import { Link, NavLink } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";
import logo from "../assets/logo.svg";

/**
 * Navbar component for site navigation and theme switching.
 *
 * @param {object} props
 * @param {string} [props.className] - Additional classes
 * @param {React.ReactNode} [props.children] - Additional content (optional)
 * @returns {JSX.Element}
 */
const Navbar = ({ className = "", children }) => {
  return (
    <nav
      className={`bg-white dark:bg-gray-900 shadow px-3 py-2 sm:px-4 sm:py-3 flex items-center justify-between ${className}`.trim()}
    >
      {/* Mobile: Logo/Brand with Theme Toggle on right */}
      <div className="flex items-center justify-between w-full sm:hidden">
        <Link
          to="/"
          className="flex items-center gap-2 text-lg font-bold text-blue-600 dark:text-blue-400 hover:opacity-80 transition-opacity"
        >
          <img src={logo} alt="Task Manager Logo" className="w-8 h-8" />
          <span>Task Manager</span>
        </Link>
        <ThemeToggle />
      </div>

      {/* Desktop: Logo/Brand + Nav Links on left, Theme Toggle on far right */}
      <div className="hidden sm:flex items-center gap-4 flex-1">
        <Link
          to="/"
          className="flex items-center gap-2 text-xl font-bold text-blue-600 dark:text-blue-400 hover:opacity-80 transition-opacity"
        >
          <img src={logo} alt="Task Manager Logo" className="w-10 h-10" />
          <span>Task Manager</span>
        </Link>

        <NavLink
          to="/"
          className={({ isActive }) =>
            `px-3 py-2 rounded hover:bg-blue-100 dark:hover:bg-gray-800 transition-colors ${
              isActive
                ? "font-semibold text-blue-700 dark:text-blue-300"
                : "text-gray-700 dark:text-gray-200"
            }`
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/tasks"
          className={({ isActive }) =>
            `px-3 py-2 rounded hover:bg-blue-100 dark:hover:bg-gray-800 transition-colors ${
              isActive
                ? "font-semibold text-blue-700 dark:text-blue-300"
                : "text-gray-700 dark:text-gray-200"
            }`
          }
        >
          Tasks
        </NavLink>
      </div>

      {/* Desktop: Theme Toggle on far right */}
      <div className="hidden sm:flex items-center ml-auto">
        <ThemeToggle />
        {children && <div className="ml-3">{children}</div>}
      </div>
    </nav>
  );
};

export default Navbar;
