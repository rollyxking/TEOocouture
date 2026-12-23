import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

const InstagramLogin = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const from = useLocation().state?.from ?? "/";
  const [formData, setFormData] = useState({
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
    const { error } = await supabase.auth.signInWithPassword({
      email: formData.username.trim(),
      password: formData.password,
    });
    if (error) setMessage(error.message);
    else navigate(from, { replace: true });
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

        {/* Login Form */}
        <div className="w-full max-w-sm space-y-5">
          {/* Main Login Card */}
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
                name="username"
                placeholder="Email"
                value={formData.username}
                onChange={handleInputChange}
                autoComplete="username"
                className="w-full px-3 py-3 text-sm bg-gray-100 border text-[#364C3D] rounded-md focus:outline-none focus:ring-2  transition placeholder-gray-500"
                required
              />
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleInputChange}
                autoComplete="current-password"
                className="w-full px-3 py-3 text-sm bg-gray-100 border text-[#364C3D] rounded-md focus:outline-none focus:ring-2  transition placeholder-gray-500"
                required
              />
              {message && <p role="alert" className="text-xs text-red-600">{message}</p>}
              <button
                type="submit"
                className="w-full bg-[#364C3D]  hover:opacity-90 text-white text-sm font-semibold py-2.5 rounded-md transition"
              >
                Log in
              </button>
            </form>

            

            

            
          </div>

          {/* Sign Up Card */}
          <div className="bg-white border border-[#364C3D] rounded-xl p-6 text-center shadow-sm">
            <p className="text-sm text-gray-900">
              Don’t have an account?{" "}
              <Link to="/signup" className="text-[#364C3D] font-semibold hover:underline">Sign up</Link>
            </p>
          </div>
        </div>
      </div>

     
    </div>
  );
};

export default InstagramLogin;
