import React from "react";
import {
  FaInstagram,
  FaFacebookF,
  FaTwitter,
  FaYoutube,
  FaLinkedinIn,
} from "react-icons/fa";

const FooterSection = () => {
  return (
    <footer className="bg-black text-gray-300 py-10">
      {/* Social Media Section */}
      <div className="flex justify-center space-x-6 mb-6">
        <a
          href="https://www.instagram.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-pink-500 transition-colors duration-300 text-xl">
          <FaInstagram />
        </a>
        <a
          href="https://www.facebook.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-blue-500 transition-colors duration-300 text-xl">
          <FaFacebookF />
        </a>
        <a
          href="https://twitter.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-sky-400 transition-colors duration-300 text-xl">
          <FaTwitter />
        </a>
        <a
          href="https://www.youtube.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-red-500 transition-colors duration-300 text-xl">
          <FaYoutube />
        </a>
        <a
          href="https://www.linkedin.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-blue-400 transition-colors duration-300 text-xl">
          <FaLinkedinIn />
        </a>
      </div>

      {/* Footer Bottom */}
      <div className="border-t border-gray-800 pt-5 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} The Music Center. All rights reserved.
      </div>
    </footer>
  );
};

export default FooterSection;
