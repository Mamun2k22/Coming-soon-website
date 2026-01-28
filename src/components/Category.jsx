import React, { useState } from "react";

const Category = ({ isOpen, isClose }) => {
  const [image, setImage] = useState(null);
  const [errorMessage, setErrorMessage] = useState(""); 
  const [successMessage, setSuccessMessage] = useState(""); 

  if (!isOpen) return null;

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    setImage(file);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage(""); // Clear previous errors
    setSuccessMessage(""); // Clear previous success messages
  
    const categoryName = event.target.categoryName.value;
  
    // Log the category name and image
    // console.log("Category Name: ", categoryName);
    // console.log("Image File: ", image);
  
    // First, upload the image to ImgBB
    const formData = new FormData();
    formData.append("image", image);
  
    try {
      // console.log("Uploading image to ImgBB...");
  
      const imgBBResponse = await fetch(
        "https://api.imgbb.com/1/upload?key=31cbdc0f8e62b64424c515941a8bfd73",
        {
          method: "POST",
          body: formData,
        }
      );
  
      const imgBBResult = await imgBBResponse.json();
      // console.log("ImgBB Response: ", imgBBResult);
  
      if (!imgBBResponse.ok) {
        throw new Error("Image upload failed");
      }
  
      const photoURL = imgBBResult.data.url;
      // console.log("Image URL from ImgBB: ", photoURL);
  
      // Now send the category name and the photoURL to the backend
      // console.log("Sending category name and image URL to backend...");
  
      const backendResponse = await fetch(`${import.meta.env.VITE_APP_SERVER_URL}api/categories`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          categoryName,
          image: photoURL,
        }),
      });
  
      const backendResult = await backendResponse.json();
      // console.log("Backend Response: ", backendResult);
  
      if (!backendResponse.ok) {
        // Handle backend error
        throw new Error(backendResult.message || "Failed to add category");
      }
  
      // Success: Show success message
      setSuccessMessage("Category added successfully!");
      console.log("Category added: ", backendResult);
    } catch (error) {
      // Handle errors from both ImgBB and the backend
      console.error("Error:", error);
      setErrorMessage(error.message || "An unexpected error occurred");
    }
  };
  

  return (
    <div>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#F1F5F9] bg-opacity-5">
        <div className="bg-white rounded-lg shadow-lg w-96 p-6 lg:w-4/12 border border-blue-400">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-semibold font-quicksand">
              Add Category
            </h2>
            <button
              onClick={isClose}
              className="text-gray-400 hover:text-gray-600"
            >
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
                Category Name
              </label>
              <input
                type="text"
                name="categoryName"
                className="w-full p-2 rounded outline-none border border-blue-500"
                placeholder="Apple iMac"
                required
              />
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-semibold mb-2">
                Category Image
              </label>
              <input
                type="file"
                className="w-full p-2 border border-gray-300 rounded"
                accept="image/*"
                onChange={handleImageUpload}
              />
              {image && (
                <div className="mt-2">
                  <p className="text-sm text-gray-500">{image.name}</p>
                  <img
                    src={URL.createObjectURL(image)}
                    alt="Preview"
                    className="mt-2 w-32 h-32 object-cover"
                  />
                </div>
              )}
            </div>

            <button
              type="submit"
              className="w-32 bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600"
            >
              Add Category
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Category;
