import { Link, useLocation } from "react-router-dom";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Projects", path: "/projects" },
  { name: "Career", path: "/career" },
  { name: "Skills", path: "/skills" },
];

export default function Navbar() {
  const location = useLocation();

  return (
    <nav className="bg-gray-50 dark:bg-gray-900 shadow-md">
      <div className="container mx-auto flex justify-center px-6 py-4">
        <ul className="flex space-x-6">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <li key={link.name}>
                <Link
                  to={link.path}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors duration-300
                    ${
                    isActive
                      ? "bg-blue-600 text-white shadow-lg"
                      : "text-gray-700 dark:text-gray-300 hover:bg-blue-200 dark:hover:bg-blue-700 hover:text-gray-900 dark:hover:text-white"
                  }`}
                >
                  {link.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
