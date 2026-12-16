import React from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-white border-top px-4 py-3 mt-auto">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2">
        <span className="text-muted small">
          © {new Date().getFullYear()} SocialPedia · Built with React & Context API
        </span>

        <div className="d-flex align-items-center gap-3">
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="text-secondary"
            aria-label="GitHub"
          >
            <FaGithub size={20} />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            className="text-secondary"
            aria-label="LinkedIn"
          >
            <FaLinkedin size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;