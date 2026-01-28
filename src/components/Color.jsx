import React, { useState } from "react";

const Color = ({ isOpen2, isClose2 }) => {
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [colorName, setColorName] = useState("");
  const [colorCode, setColorCode] = useState("#000000"); // Default color code

  if (!isOpen2) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Reset messages
    setErrorMessage("");
    setSuccessMessage("");

    // Prepare data to send
    const data = {
      name: colorName,
      code: colorCode,
    };

    try {
      const response = await fetch(`${import.meta.env.VITE_APP_SERVER_URL}api/colors`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (response.ok) {
        setSuccessMessage(result.message);
        setColorName("");
        setColorCode("#000000"); // Reset color picker
      } else {
        setErrorMessage(result.message);
      }
    } catch (error) {
      console.error("Error adding color:", error);
      setErrorMessage("Internal Server Error");
    }
  };

  return (
    <div>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#F1F5F9] bg-opacity-5">
        <div className="bg-white rounded-lg shadow-lg w-96 p-6 lg:w-4/12 border border-blue-400">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-semibold font-quicksand">Add Color</h2>
            <button onClick={isClose2} className="text-gray-400 hover:text-gray-600">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Display success or error messages */}
          {successMessage && <p className="text-green-600 mb-4">{successMessage}</p>}
          {errorMessage && <p className="text-red-600 mb-4">{errorMessage}</p>}

          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-semibold mb-2">
                Color Name
              </label>
              <input
                type="text"
                name="ColorName"
                value={colorName}
                onChange={(e) => setColorName(e.target.value)}
                className="w-full p-2 rounded outline-none border border-blue-500"
                placeholder="color name"
                required
              />
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-semibold mb-2">
                Color Code
              </label>
              <div className="flex items-center">
                <input
                  type="text"
                  name="colorCode"
                  value={colorCode}
                  onChange={(e) => setColorCode(e.target.value)}
                  placeholder="Color Code (e.g., #FF5733)"
                  className="p-2 rounded w-full outline-none border border-blue-500 mr-2"
                  required
                />
                <input
                  type="color"
                  value={colorCode}
                  onChange={(e) => setColorCode(e.target.value)}
                  className="w-10 h-10 rounded border"
                />
              </div>
            </div>

            {/* Submit button */}
            <button
              type="submit"
              className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600"
            >
              Submit Color
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Color;
