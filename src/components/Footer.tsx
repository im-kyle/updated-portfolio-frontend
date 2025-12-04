import { FaLinkedin, FaEnvelope, FaPhone } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white py-10">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
        {/* Branding / Name */}
        <div className="text-center md:text-left">
          <h2 className="text-2xl font-bold">Kyle Horne</h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Full-Stack Software Engineer
          </p>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col items-center space-y-2">
          <a
            href="mailto:imkyle.dev@gmail.com"
            className="flex items-center space-x-2 hover:text-blue-500 transition-colors"
          >
            <FaEnvelope /> <span>imkyle.dev@gmail.com</span>
          </a>
          <a
            href="tel:+19167900714"
            className="flex items-center space-x-2 hover:text-blue-500 transition-colors"
          >
            <FaPhone /> <span>(916) 790-0714</span>
          </a>
          <a
            href="https://linkedin.com/in/khorne-dev"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 hover:text-blue-500 transition-colors"
          >
            <FaLinkedin /> <span>LinkedIn</span>
          </a>
        </div>

        {/* Quick Links */}
        <div className="flex space-x-6 text-gray-700 dark:text-gray-300">
          <a href="#home" className="hover:text-blue-500 transition-colors">
            Home
          </a>
          <a href="#projects" className="hover:text-blue-500 transition-colors">
            Projects
          </a>
          <a href="#career" className="hover:text-blue-500 transition-colors">
            Career
          </a>
          <a href="#skills" className="hover:text-blue-500 transition-colors">
            Skills
          </a>
        </div>
      </div>

      <div className="mt-10 text-center text-gray-500 dark:text-gray-400 text-sm">
        &copy; {new Date().getFullYear()} Kyle Horne. All rights reserved.
      </div>
    </footer>
  );
}