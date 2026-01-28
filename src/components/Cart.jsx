import React, { useEffect, useState } from "react";
import useCart from "../hooks/useCart";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useUser } from "../hooks/userContext";
import { useQueryClient } from "@tanstack/react-query";
import { Link, useLoaderData } from "react-router-dom";
const Cart = () => {
  const productDetailsData = useLoaderData();

  const [cart, refetch] = useCart();
  const queryClient = useQueryClient();
  const { user } = useUser();
  const userId = user?.id;
  const [quantities, setQuantities] = useState({});
  useEffect(() => {
    const initialQuantities = cart.reduce((acc, item) => {
      acc[item._id] = item.quantity || 1;
      return acc;
    }, {});
    setQuantities(initialQuantities);
  }, [cart]);

  const updateCartQuantity = async (itemId, newQuantity) => {
    try {
      // Send API request to update quantity
      const { data } = await axios.patch(
        `${import.meta.env.VITE_APP_SERVER_URL}api/cart/${userId}/${itemId}`,
        { quantity: newQuantity }
      );

      // Update cache with the updated cart item
      queryClient.setQueryData(["cart", userId], (oldCart) => {
        if (!oldCart) return []; // Handle edge case where cart is undefined
        return oldCart.map((item) =>
          item._id === itemId
            ? {
                ...item,
                ...data.cartItem, // Use updated data from the backend
              }
            : item
        );
      });

      // Show success notification
      toast.success("Quantity updated successfully!");
    } catch (error) {
      // Handle errors
      console.error("Error updating quantity:", error);

      if (error.response && error.response.data.message) {
        toast.error(error.response.data.message);
      } else {
        toast.error("Failed to update quantity.");
      }
    }
  };

  const handleIncrease = async (itemId) => {
    setQuantities((prevQuantities) => ({
      ...prevQuantities,
      [itemId]: prevQuantities[itemId] + 1,
    }));
    await updateCartQuantity(itemId, quantities[itemId] + 1);
  };

  const handleDecrease = async (itemId) => {
    setQuantities((prevQuantities) => ({
      ...prevQuantities,
      [itemId]: Math.max(prevQuantities[itemId] - 1, 1),
    }));
    await updateCartQuantity(itemId, quantities[itemId] - 1);
  };
  const subTotal = cart.reduce(
    (total, item) => total + item.itemPrice * item.quantity,
    0
  );

  const handleDelete = async (itemId) => {
    try {
      await axios.delete(
        `${import.meta.env.VITE_APP_SERVER_URL}api/cart/${userId}/${itemId}`
      );
      toast.success("Item successfully deleted!", {
        position: "top-center",
        autoClose: 500,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
      });

      // Optimistically update the local cart state without reload
      queryClient.setQueryData(["cart", userId], (oldCart) => {
        return oldCart.filter((item) => item._id !== itemId);
      });
    } catch (error) {
      console.error("Error deleting item:", error);

      // Show error toast notification
      toast.error("Error deleting item from cart.", {
        position: "top-center",
        autoClose: 500,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
      });
      refetch();
    }
  };

  return (
    <>
      <div className="text-center font-poppins text-lg xl:text-2xl py-5">
        {" "}
        <h1 className="text">Shopping Cart</h1>
      </div>
      <div className="p-1">
        <div class="font-sans">
          <div class="flex md:flex-row flex-col md:w-[100%] w-full gap-2 max-lg:max-w-3xl">
            <div className="md:w-[77%] w-full bg-white divide-y divide-gray-300">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-blue-500 to-purple-600">
                  <tr className="md:font-bold font-quicksand text-white font-medium md:text-[16px] text-[14px]">
                    <th className="text-left py-3 pl-2">Product Details</th>
                    <th className="text-center py-3">Quantity</th>
                    <th className="text-center py-3">Price</th>
                    <th className="text-center py-3">Delete</th>
                  </tr>
                </thead>
                <tbody>
                  {cart.map((item) => (
                    <tr
                      key={item._id}
                      className="border-b border-gray-300 font-poppins"
                    >
                      <td className="py-4 flex items-center md:w-[340px] w-[200px] gap-3">
                        <div className="md:w-28 w-16 h-16 md:h-28 shrink-0">
                          <img
                            src={item.productId?.productImage}
                            alt="Smart Watch Timex"
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <div>
                          <h3 className="text-sm font-normal text-gray-700 md:w-80 w-32">
                            {item.productId?.productName}
                          </h3>

                          {/* Conditionally render each dropdown based on the availability of size, color, or weight */}
                          {/* <div className="dropdown-section">

  {Array.isArray(item.productId?.sizeWeight) &&
    item.productId.sizeWeight.some(sw => sw.size) && (
      <div className="w-full sm:w-auto inline-block">
        <label className="text-xs font-semibold text-gray-600 mr-1">
          Size:
        </label>
        <select
          onChange={(e) => handleSizeChange(e.target.value)}
          className="border border-gray-300 text-xs px-2 py-1 rounded w-full sm:w-auto"
          value={item.selectedSize || item.productId.sizeWeight.find(sw => sw.size)?.size} // Default to the first available size
        >
          {item.productId.sizeWeight
            .filter(sw => sw.size) 
            .map((sw, index) => (
              <option key={index} value={sw.size}>
                {sw.size}
              </option>
            ))}
        </select>
      </div>
    )}


  {item.productId?.color && item.productId.color.length > 0 && (
    <div className="w-full sm:w-auto inline-block">
      <label className="text-xs font-semibold text-gray-600 mr-1">
        Color:
      </label>
      <select
        onChange={(e) => handleColorChange(e.target.value)}
        className="border border-gray-300 text-xs px-2 py-1 rounded w-full sm:w-auto"
        value={item.selectedColor || item.productId.color[0]} 
      >
        {item.productId.color.map((color, index) => (
          <option key={index} value={color}>
            {color}
          </option>
        ))}
      </select>
    </div>
  )}


  {Array.isArray(item.productId?.sizeWeight) &&
    item.productId.sizeWeight.some(sw => sw.weight) && (
      <div className="w-full sm:w-auto inline-block">
        <label className="text-xs font-semibold text-gray-600 mr-1">
          Weight:
        </label>
        <select
          onChange={(e) => handleWeightChange(e.target.value)}
          className="border border-gray-300 text-xs px-2 py-1 rounded w-full sm:w-auto"
          value={item.selectedWeight || item.productId.sizeWeight.find(sw => sw.weight)?.weight} // Default to the first available weight
        >
          {item.productId.sizeWeight
            .filter(sw => sw.weight)
            .map((sw, index) => (
              <option key={index} value={sw.weight}>
                {sw.weight}
              </option>
            ))}
        </select>
      </div>
    )}
</div> */}
                        </div>
                      </td>
                      <td className="text-center py-4">
                        <div className="flex items-center justify-center md:gap-3 gap-2">
                          <button
                            type="button"
                            onClick={() => handleDecrease(item._id)}
                            className="flex items-center justify-center md:w-5 md:h-5 h-4 w-4 bg-blue-600 outline-none rounded-full"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              className="w-2 fill-white Decrease"
                              viewBox="0 0 124 124"
                            >
                              <path d="M112 50H12C5.4 50 0 55.4 0 62s5.4 12 12 12h100c6.6 0 12-5.4 12-12s-5.4-12-12-12z"></path>
                            </svg>
                          </button>
                          <span className="font-bold text-sm leading-[18px]">
                            {quantities[item._id]}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleIncrease(item._id)}
                            className="flex items-center justify-center md:w-5 md:h-5 h-4 w-4 bg-blue-600 outline-none rounded-full"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              className="w-2 fill-white Increse"
                              viewBox="0 0 42 42"
                            >
                              <path d="M37.059 16H26V4.941C26 2.224 23.718 0 21 0s-5 2.224-5 4.941V16H4.941C2.224 16 0 18.282 0 21s2.224 5 4.941 5H16v11.059C16 39.776 18.282 42 21 42s5-2.224 5-4.941V26h11.059C39.776 26 42 23.718 42 21s-2.224-5-4.941-5z"></path>
                            </svg>
                          </button>
                        </div>
                      </td>
                      <td className="text-center py-4">
                        <h4 className="text-base font-semibold text-gray-800">
                          {item.itemPrice}
                        </h4>
                      </td>
                      <td className="text-center py-4">
                        <div
                          onClick={() => handleDelete(item._id)}
                          className="flex justify-center items-center w-8 h-8 bg-red-100 rounded-full cursor-pointer hover:bg-red-200 md:ml-4 ml-4"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            class="w-4 fill-red-500 inline cursor-pointer"
                            viewBox="0 0 24 24"
                          >
                            <path
                              d="M19 7a1 1 0 0 0-1 1v11.191A1.92 1.92 0 0 1 15.99 21H8.01A1.92 1.92 0 0 1 6 19.191V8a1 1 0 0 0-2 0v11.191A3.918 3.918 0 0 0 8.01 23h7.98A3.918 3.918 0 0 0 20 19.191V8a1 1 0 0 0-1-1Zm1-3h-4V2a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v2H4a1 1 0 0 0 0 2h16a1 1 0 0 0 0-2ZM10 4V3h4v1Z"
                              data-original="#000000"
                            ></path>
                            <path
                              d="M11 17v-7a1 1 0 0 0-2 0v7a1 1 0 0 0 2 0Zm4 0v-7a1 1 0 0 0-2 0v7a1 1 0 0 0 2 0Z"
                              data-original="#000000"
                            ></path>
                          </svg>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* shipping Info */}
            <div class="lg:w-[28%] bg-[#F1F5F9] p-6 lg:sticky top-0 shadow-lg rounded border border-blue-500 h-full">
              <ul class="text-gray-800 divide-y divide-gray-300">
                <li class="flex flex-wrap gap-4 text-sm pb-4 font-semibold">
                  Subtotal <span class="ml-auto">TK {subTotal}</span>
                </li>
                <li class="flex flex-wrap gap-4 text-sm py-4 font-semibold">
                  Shipping <span class="ml-auto">TK 0</span>
                </li>
                <li class="flex flex-wrap gap-4 text-sm pt-4 font-bold">
                  Total Price <span class="ml-auto">TK {subTotal}</span>
                </li>
              </ul>

              <Link
                to={{
                  pathname: "/checkout",
                }}
              >
                <button
                  type="button"
                  class="mt-8 max-w-md text-sm px-6 py-3 w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:bg-blue-700 text-white font-semibold tracking-wide rounded-lg"
                >
                  Checkout
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
      <ToastContainer />
    </>
  );
};

export default Cart;

{
  /* <div class="mt-8">
                <h3 class="text-base font-bold text-gray-800">
                  Apply promo code
                </h3>
                <div class="flex border border-blue-600 overflow-hidden max-w-md rounded-lg mt-4">
                  <input
                    type="email"
                    placeholder="Promo code"
                    class="w-full outline-none bg-white text-gray-800 text-sm px-4 py-3 bg-white"
                  />

                  <button
                    type="button"
                    class="flex items-center justify-center bg-gradient-to-r from-blue-500 to-purple-600 hover:bg-blue-700 px-6 py-3 font-semibold tracking-wide text-sm text-white outline-none"
                  >
                    Apply
                  </button>
                </div>
              </div> */
}
