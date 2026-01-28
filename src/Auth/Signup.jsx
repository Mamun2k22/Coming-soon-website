import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FaGoogle, FaPhoneAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useUser } from "../hooks/userContext";
import axios from "axios";

const Signup = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();
  const [step, setStep] = useState(1); // Step 1: Enter Phone, Step 2: Enter OTP
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const navigate = useNavigate();
  const { updateUser } = useUser();


  const handleGoogleLogin = () => {
    window.location.href = "${import.meta.env.VITE_APP_SERVER_URL}api/auth/google"; // ✅ Correct
  };
  

// Handle Google authentication response
useEffect(() => {
  const urlParams = new URLSearchParams(window.location.search);
  const token = urlParams.get("token");
  const userData = urlParams.get("user");

  if (token && userData) {
    const user = JSON.parse(decodeURIComponent(userData));

    // Save token and user info
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));
    
    // Update user context
    updateUser(user);

    toast.success("Google login successful!");
    navigate("/"); // Redirect after login
  }
}, [navigate, updateUser]);


  // Handle sending OTP
  const handleSendOtp = async (data) => {
    try {
      const payload = { mobile: data.mobile };
      console.log("📤 Sending OTP request with payload:", payload);

      const response = await fetch(`${import.meta.env.VITE_APP_SERVER_URL}api/auth/send-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      console.log("📩 OTP response status:", response.status);

      if (response.ok) {
        toast.info("OTP sent to your phone number");
        setMobile(data.mobile); // Save mobile number for OTP verification
        setStep(2);
      } else {
        const error = await response.json();
        console.error("❌ OTP send error:", error);
        toast.error(`Error: ${error.message}`);
      }
    } catch (err) {
      console.error("🌐 Network error while sending OTP:", err);
      toast.error("Network error while sending OTP");
    }
  };

  // Handle verifying OTP
  const handleVerifyOtp = async (data) => {
    try {
      const payload = { mobile, otp: String(data.otp) };

      console.log("🔍 Verifying OTP with payload:", payload);

      const response = await fetch(
        `${import.meta.env.VITE_APP_SERVER_URL}api/auth/verify-otp`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
          credentials: "include", // Include cookies
        }
      );

      console.log("📩 OTP verification response status:", response.status);

      if (response.ok) {
        const result = await response.json();
        console.log("✅ OTP verified successfully:", result);

        toast.success("Authentication successful");

        // Store the token in localStorage
        localStorage.setItem("token", result.token);

        // Store user data in localStorage
        localStorage.setItem(
          "user",
          JSON.stringify({
            id: result.user.id,
            mobile: result.user.mobile,
            isVerified: result.user.isVerified,
            role: result.user.role,
          })
        );

        // Update the user in the context
        updateUser({
          id: result.user.id,
          mobile: result.user.mobile,
          isVerified: result.user.isVerified,
          role: result.user.role,
        });

        // Navigate to the home page
        navigate("/");
      } else {
        const error = await response.json();
        console.error("❌ OTP verification error:", error);
        toast.error(`Error: ${error.message}`);
      }
    } catch (err) {
      console.error("🌐 Network error while verifying OTP:", err);
      toast.error("Network error while verifying OTP");
    }
  };



  return (
    <div>
      <div className="bg-[#F1F1F1] md:h-[450px] flex items-center justify-center">
        <div className="container mx-auto my-10">
          <div className="max-w-md mx-auto bg-white rounded-lg overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-300">
            {/* Header */}
            <div className="text-center py-6 bg-gradient-to-r from-blue-500 to-purple-600 text-white">
              <h1 className="text-3xl font-bold">Welcome</h1>
              <p className="mt-2">
                {step === 1 ? "Sign up with your phone number" : "Verify OTP"}
              </p>
            </div>

            {/* Form Body */}
            <div className="px-8 py-6">
              {step === 1 && (
                <form
                  onSubmit={handleSubmit(handleSendOtp)}
                  className="space-y-4"
                >
                  <div className="relative">
                    <label
                      className="block text-sm font-semibold text-gray-700 mb-1 font-poppins"
                      htmlFor="mobile"
                    >
                      Phone Number
                    </label>
                    <input
                      type="text"
                      {...register("mobile", {
                        required: "Phone number is required",
                        pattern: {
                          value: /^[0-9]{11}$/,
                          message: "Enter a valid 11-digit phone number",
                        },
                      })}
                      name="mobile"
                      id="mobile"
                      className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 pl-10"
                      placeholder="Enter your phone number"
                    />
                    <FaPhoneAlt className="absolute left-3 top-10 text-gray-400" />
                    {errors.mobile && (
                      <span className="text-red-500">
                        {errors.mobile.message}
                      </span>
                    )}
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-2 rounded-md hover:opacity-90 transition-opacity duration-300 transform hover:scale-105"
                  >
                    Send OTP
                  </button>
                </form>
              )}
              {step === 2 && (
                <form
                  onSubmit={handleSubmit(handleVerifyOtp)}
                  className="space-y-4"
                >
                  <div className="relative">
                    <label
                      className="block text-sm font-medium text-gray-700 mb-1"
                      htmlFor="otp"
                    >
                      Enter OTP
                    </label>
                    <input
                      type="text"
                      {...register("otp", {
                        required: "OTP is required",
                        pattern: {
                          value: /^[0-9]{4}$/,
                          message: "Enter a valid 4-digit OTP",
                        },
                      })}
                      name="otp"
                      id="otp"
                      className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                      placeholder="Enter OTP"
                    />
                    {errors.otp && (
                      <span className="text-red-500">{errors.otp.message}</span>
                    )}
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-2 rounded-md hover:opacity-90 transition-opacity duration-300 transform hover:scale-105"
                  >
                    Verify OTP
                  </button>
                </form>
              )}
              {/* Divider */}
              {/* <div className="relative flex items-center my-6">
                <div className="flex-grow border-t border-gray-300"></div>
                <span className="mx-3 text-gray-600 text-sm">
                  Or continue with
                </span>
                <div className="flex-grow border-t border-gray-300"></div>
              </div> */}

           {/* Google Login Button */}
           {/* <div className="flex justify-center">
                <button
                    onClick={handleGoogleLogin}  // Trigger Google login
                  className="w-full flex items-center justify-center gap-2 bg-white border border-gray-300 text-gray-700 py-2 rounded-md hover:bg-gray-100 transition-colors duration-300 shadow-md"
                >
                  <img
                    className="max-w-[25px]"
                    src="https://ucarecdn.com/8f25a2ba-bdcf-4ff1-b596-088f330416ef/"
                    alt="Google"
                  />
                  Continue with Google
                </button>
              </div> */}
            </div>
          </div>
        </div>
      </div>
      <ToastContainer position="top-center" autoClose={3000} hideProgressBar />
    </div>
  );
};

export default Signup;
