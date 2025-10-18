import React from "react";

/**
 * Footer component with links and copyright information.
 *
 * @param {object} props
 * @param {string} [props.className] - Additional classes
 * @param {React.ReactNode} [props.children] - Additional content (optional)
 * @returns {JSX.Element}
 */
const Footer = ({ className = "", children }) => {
  return (
    <footer
      className={`bg-white dark:bg-gray-900 border-t mt-6 sm:mt-8 py-4 px-3 sm:px-4 text-center text-gray-600 dark:text-gray-300 ${className}`.trim()}
    >
      <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
        <div className="text-sm sm:text-base">
          &copy; {new Date().getFullYear()} Task Manager. All rights reserved.
        </div>
        <div className="flex flex-col sm:flex-row gap-3 items-center justify-center">
          <a href="/" className="hover:underline text-sm sm:text-base">
            Home
          </a>
          <a href="/tasks" className="hover:underline text-sm sm:text-base">
            Tasks
          </a>
          <a
            href="https://github.com/Mayen007"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline text-sm sm:text-base"
          >
            GitHub
          </a>
        </div>
      </div>
      {children && <div className="mt-2">{children}</div>}
    </footer>
  );
};

export default Footer;
