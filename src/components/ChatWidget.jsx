import React, { useState } from "react";
import { BsChatDotsFill, BsX } from "react-icons/bs";
import { FaFacebookMessenger, FaWhatsapp } from "react-icons/fa";

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 flex items-end flex-col">
      {/* Chat Box */}
      {isOpen && (
        <div 
          className="rounded-lg shadow-xl p-4 mb-3 w-64"
          style={{ backgroundColor: 'white' }}
        >
          <h4 className="text-lg font-bold mb-2 text-gray-800">Hi there! 👋</h4>
          <p className="text-sm mb-4 text-gray-600">
            Let us know if we can help you with anything at all.
          </p>
          <ul>
            <li className="mb-2">
              <a
                href="https://m.me/Farmiaan"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center p-2 border border-gray-200 rounded-lg hover:bg-gray-50 text-gray-700"
              >
                <FaFacebookMessenger className="text-blue-600 mr-2" size={20} />
                Messenger
              </a>
            </li>
            <li>
              <a
                href="https://wa.me/+8801325275059"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center p-2 border border-gray-200 rounded-lg hover:bg-gray-50 text-gray-700"
              >
                <FaWhatsapp className="text-green-500 mr-2" size={20} />
                WhatsApp
              </a>
            </li>
          </ul>
        </div>
      )}

      {/* Chat Button with "Chat Us" text */}
      <div className="flex items-center gap-2">
        {/* Chat Us Text - Always visible */}
        <div className="bg-gray-100  px-3 py-2 rounded-lg shadow-md">
          <span className="text-sm font-medium text-gray-700">Chat Us</span>
        </div>
        
        {/* Chat Button */}
        <button
          className="bg-gradient-to-r from-orange-400 to-[#EC4237] text-white p-4 rounded-full shadow-lg hover:opacity-90 transition duration-300"
          onClick={toggleChat}
        >
          {isOpen ? <BsX size={24} /> : <BsChatDotsFill size={24} />}
        </button>
      </div>
    </div>
  );
};

export default ChatWidget;