import React, { useState } from "react";
import { motion } from "framer-motion";
import { Eye, EyeOff, UserPlus } from "lucide-react";

const SignUp = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F9FAF9] dark:bg-[#2D3F32] px-4">
      <div className="flex w-full max-w-5xl bg-white dark:bg-[#364C3D] rounded-2xl shadow-xl overflow-hidden border border-[#9FAF8A]/40 dark:border-[#E6BFCB]/30">
        
        {/* Left Side - Image Section */}
        <div className="hidden md:flex w-1/2 bg-[#E6BFCB] dark:bg-[#2D3F32] items-center justify-center p-6">
          <img
            src="https://i.pinimg.com/736x/a6/0a/a6/a60aa6c124908c2bc5d11a5448fe6f11.jpg"
            alt="Sign up visual"
            className="rounded-2xl shadow-lg"
          />
        </div>

        {/* Right Side - Form */}
        <div className="w-full md:w-1/2 p-8 flex flex-col justify-center">
          {/* Title */}
          <h2 className="text-3xl font-bold text-center text-[#364C3D] dark:text-[#E6BFCB]">
            Create Account
          </h2>
          <p className="mt-2 text-center text-sm text-[#6B7A6F] dark:text-[#E6BFCB]/80">
            Start your journey with us
          </p>

          {/* Form */}
          <form className="mt-8 space-y-6">
            {/* Name */}
            <div>
              <input
                type="text"
                placeholder="Full Name"
                className="mt-1 w-full px-4 py-2 rounded-lg border border-[#9FAF8A] dark:border-[#E6BFCB] 
                bg-white dark:bg-[#2D3F32] text-[#364C3D] dark:text-[#E6BFCB] 
                placeholder-[#A0B192] focus:ring-2 focus:ring-[#E6BFCB] 
                dark:focus:ring-[#9FAF8A] outline-none transition"
                required
              />
            </div>

            {/* Email */}
            <div>
              <input
                type="email"
                placeholder="Email Address"
                className="mt-1 w-full px-4 py-2 rounded-lg border border-[#9FAF8A] dark:border-[#E6BFCB] 
                bg-white dark:bg-[#2D3F32] text-[#364C3D] dark:text-[#E6BFCB] 
                placeholder-[#A0B192] focus:ring-2 focus:ring-[#E6BFCB] 
                dark:focus:ring-[#9FAF8A] outline-none transition"
                required
              />
            </div>

            {/* Password */}
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                className="w-full px-4 py-2 rounded-lg border border-[#9FAF8A] dark:border-[#E6BFCB] 
                bg-white dark:bg-[#2D3F32] text-[#364C3D] dark:text-[#E6BFCB] 
                placeholder-[#A0B192] focus:ring-2 focus:ring-[#E6BFCB] 
                dark:focus:ring-[#9FAF8A] outline-none transition"
                required
              />
              <button
                type="button"
                className="absolute right-3 top-2 text-[#A0B192] dark:text-[#E6BFCB]/70"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeOff className="h-5 w-5" />
                ) : (
                  <Eye className="h-5 w-5" />
                )}
              </button>
            </div>

            {/* Submit */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              className="w-full flex items-center justify-center px-4 py-3 
              bg-[#364C3D] dark:bg-[#E6BFCB] text-white dark:text-[#364C3D] 
              font-semibold rounded-lg shadow-md hover:bg-[#9FAF8A] 
              dark:hover:bg-[#2F4033] transition"
            >
              <UserPlus className="mr-2 h-5 w-5" />
              Sign Up
            </motion.button>
          </form>

          {/* Footer */}
          <p className="mt-6 text-center text-sm text-[#6B7A6F] dark:text-[#E6BFCB]/70">
            Already have an account?{" "}
            <a
              href="/login"
              className="font-semibold text-[#364C3D] dark:text-[#E6BFCB] hover:underline"
            >
              Log in
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
