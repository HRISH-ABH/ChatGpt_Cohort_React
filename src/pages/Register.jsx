import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { ToastContainer } from "react-toastify";

import { showToast } from "../utils/ToastUtils";
import api from "../service/api.service";

const Register = () => {
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const submitHandler = async (data) => {
    try {
      setIsLoading(true);
      const response = await api.post("/auth/register", data);
      if(response?.data?.message) {
        showToast(response.data.message, (response.data.success==true?"success":"error"), {
          icon: "🎉",
        });
      }
    //   showToast("Registration successful!", "success");
      reset();
      // navigate("/login");
    } catch (error) {
      if (error.response?.data?.message) {
        showToast(
          error.response.data.message,
            "error",
            {
                icon: "❌",
                action: {
                label: "Retry",
                onClick: () => submitHandler(data),
                },
            }
        );
      } else {
        showToast(
          error.response?.data?.message || "Registration failed",
          "error"
        );
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <ToastContainer
        position={window.innerWidth <= 768 ? "top-center" : "top-right"}
        autoClose={3000}
        limit={1}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        className="toast-container"
      />

      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="w-96 bg-violet-100 rounded-md shadow-lg p-6 m-4">
          <div className="flex flex-col items-center justify-center mb-6">
            <h1 className="text-2xl font-bold">Register</h1>
            <h3 className="text-sm text-gray-600">Let's Begin</h3>
          </div>

          <form
            onSubmit={handleSubmit(submitHandler)}
            className="flex flex-col gap-4"
          >
            <input
              className="px-3 py-2 border-b w-full rounded focus:outline-none disabled:bg-gray-100"
              type="text"
              {...register("username", { required: "Username is required" })}
              placeholder="Enter Username"
              disabled={isLoading}
            />
            {errors.username && (
              <span className="text-red-500 text-sm">
                {errors.username.message}
              </span>
            )}

            <input
              className="px-3 py-2 border-b w-full rounded focus:outline-none disabled:bg-gray-100"
              type="email"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: "Invalid email address",
                },
              })}
              placeholder="Enter email"
              disabled={isLoading}
            />
            {errors.email && (
              <span className="text-red-500 text-sm">
                {errors.email.message}
              </span>
            )}

            <input
              className="px-3 py-2 border-b w-full rounded focus:outline-none disabled:bg-gray-100"
              type="password"
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Password must be at least 6 characters",
                },
              })}
              placeholder="Enter password"
              disabled={isLoading}
            />
            {errors.password && (
              <span className="text-red-500 text-sm">
                {errors.password.message}
              </span>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className={`bg-blue-400 text-white py-2 px-4 rounded transition-colors mt-4
              ${
                isLoading
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:bg-blue-600"
              }`}
            >
              {isLoading ? (
                <span className="flex items-center justify-center">
                  <svg
                    className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Registering...
                </span>
              ) : (
                "Register"
              )}
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Register;
