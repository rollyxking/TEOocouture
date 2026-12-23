import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

const InstagramSignUp = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    fullName: "",
    username: "",
    password: "",
  });

  // 🔹 Screenshots
  const screenshots = [
    { id: 1, image: "/images/screenshot.jpg" },
    { id: 2, image: "/images/screebshot1.jpg" },
    { id: 3, image: "/images/screenshot3.jpg" },
    { id: 4, image: "/images/screenshot4.jpg" },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % screenshots.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    const { email, password, fullName, username } = formData;
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { fullName, username } },
    });
    if (error) setMessage(error.message);
    else if (data.session) navigate("/");
    else setMessage("Check your email to confirm your account, then log in.");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center">
      <div className="flex max-w-5xl w-full justify-center items-center gap-12 px-6">
        
        {/* Phone Mockup */}
        <div className="hidden lg:block relative">
          <div className="relative w-[380px] h-[580px]">
            <div className="absolute inset-0 bg-black rounded-3xl p-3 shadow-2xl">
              <div className="w-full h-full bg-white rounded-2xl overflow-hidden relative">
                <div className="absolute inset-4 rounded-xl overflow-hidden">
                  {screenshots.map((screenshot, index) => (
                    <img
                      key={screenshot.id}
                      src={screenshot.image}
                      alt={`screenshot-${screenshot.id}`}
                      className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
                        index === currentSlide ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sign Up Form */}
        <div className="w-full max-w-sm space-y-5">
          {/* Main Sign Up Card */}
          <div className="bg-white border text-[#364C3D] rounded-xl p-10 shadow-md">
            
            <div className="text-center mb-8">
              <h1
                className="text-5xl font-normal bg-gradient-to-r text-[#364C3D]  bg-clip-text "
                style={{ fontFamily: "Billabong, cursive" }}
              >
                Teocuture
              </h1>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="email"
                name="email"
                placeholder="Mobile Number or Email"
                value={formData.email}
                onChange={handleInputChange}
                autoComplete="email"
                className="w-full px-3 py-3 text-sm bg-gray-100 border text-[#364C3D] rounded-md focus:outline-none focus:ring-2 transition placeholder-gray-500"
                required
              />
              <input
                type="text"
                name="fullName"
                placeholder="Full Name"
                value={formData.fullName}
                onChange={handleInputChange}
                autoComplete="name"
                className="w-full px-3 py-3 text-sm bg-gray-100 border text-[#364C3D] rounded-md focus:outline-none focus:ring-2 transition placeholder-gray-500"
                required
              />
              <input
                type="text"
                name="username"
                placeholder="Username"
                value={formData.username}
                onChange={handleInputChange}
                autoComplete="username"
                className="w-full px-3 py-3 text-sm bg-gray-100 border text-[#364C3D] rounded-md focus:outline-none focus:ring-2 transition placeholder-gray-500"
                required
              />
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleInputChange}
                autoComplete="new-password"
                className="w-full px-3 py-3 text-sm bg-gray-100 border text-[#364C3D] rounded-md focus:outline-none focus:ring-2 transition placeholder-gray-500"
                required
              />
              {message && <p role="alert" className="text-xs">{message}</p>}
              <button
                type="submit"
                className="w-full bg-[#364C3D] hover:opacity-90 text-white text-sm font-semibold py-2.5 rounded-md transition"
              >
                Sign up
              </button>
            </form>

            {/* Terms */}
            <p className="text-xs text-center text-gray-500 mt-4">
              By signing up, you agree to our{" "}
              <a href="#" className="font-semibold hover:underline">
                Terms
              </a>
              ,{" "}
              <a href="#" className="font-semibold hover:underline">
                Privacy Policy
              </a>{" "}
              and{" "}
              <a href="#" className="font-semibold hover:underline">
                Cookies Policy
              </a>
              .
            </p>
          </div>

          {/* Login Card */}
          <div className="bg-white border border-[#364C3D] rounded-xl p-6 text-center shadow-sm">
            <p className="text-sm text-gray-900">
              Have an account?{" "}
              <a href="/login" className="text-[#364C3D] font-semibold hover:underline">
                Log in
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InstagramSignUp;
