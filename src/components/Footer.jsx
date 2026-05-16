import React from "react";
import { FaWhatsapp, FaHeart } from "react-icons/fa";

function Footer() {
  const whatsappNumber = "919876543210";
  const message = "Hello! I'm interested in your tiffin service.";
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;

  return (
    <>
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg transition-transform duration-300 hover:scale-110"
        aria-label="Chat on WhatsApp"
      >
        <FaWhatsapp size={26} />
      </a>
      <footer className="bg-gray-900 text-white py-6">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between text-center md:text-left">
          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()} All Rights Reserved.
          </p>
          <p className="text-sm text-gray-400 mt-2 md:mt-0 flex items-center gap-1">
            Baked with <FaHeart className="text-red-500" /> by{" "}
            <span className="text-orange-400 font-semibold">
              ankuraaryan5
            </span>
          </p>
        </div>
      </footer>
    </>
  );
}

export default Footer;