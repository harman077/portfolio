import React from 'react';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa'; // Optional icons

const Footer = () => {
  return (
    <footer className="bg-dark text-white py-4 mt-auto">
      <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center">
        {/* Copyright */}
        <div>
          <p className="mb-0">&copy; {new Date().getFullYear()} Harman. All Rights Reserved.</p>
        </div>

        {/*Social Links */}
        <div className="mt-2 mt-md-0">
          <a href="https://github.com/harman077" target="_blank" rel="noopener noreferrer" className="text-white me-3">
            <FaGithub size={24} />
          </a>
          <a href="https://www.linkedin.com/in/harman-dhaliwal-8a516024a/" target="_blank" rel="noopener noreferrer" className="text-white me-3">
            <FaLinkedin size={24} />
          </a>
          
        </div>
      </div>
    </footer>
  );
};

export default Footer;
