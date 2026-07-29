import React, { useState } from "react"; // 1. useState import kiya
import axios from "axios";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const Createpost = () => {
  const navigate = useNavigate();
  // 2. Loading state banayi jo shuru mein false hogi
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true); // 3. Upload shuru hote hi loading screen active

    const formData = new FormData(e.target);

    axios
      .post("http://localhost:3000/createpost", formData)
      .then((res) => {
        // Success hone par direct feed par redirect karega
        navigate("/feed");
      })
      .catch((err) => {
        console.log(err);
        alert("error Agya hai Bhai...");
        setLoading(false); // Error ki soorat mein loading band taake user dobara try kare
      });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Glow Effect Layer */}

      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/3 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* 4. Glassmorphism Loading Spinner (Sirf tab dikhega jab loading true hogi) */}
      {loading && (
        <div className="absolute inset-0 bg-slate-950/70 backdrop-blur-md z-50 flex flex-col items-center justify-center space-y-4">
          {/* Tailwind Animated Ring */}
          <div className="w-14 h-14 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
          <div className="text-center space-y-1">
            <p className="text-indigo-400 font-semibold tracking-wide text-lg animate-pulse">
              Publishing Post...
            </p>
            <p className="text-xs text-slate-500">
              Uploading your file securely
            </p>
          </div>
        </div>
      )}

      {/* Form Container */}
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl shadow-xl p-6 sm:p-8 relative z-10">
        {/* Title */}
        <h1 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent mb-6 text-center">
          Create New Post
        </h1>

        {/* Form Element */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* File Input Wrapper */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300 block">
              Choose Image
            </label>
            <input
              type="file"
              name="Image"
              accept="image/*"
              disabled={loading} // Loading ke dauran fields freeze ho jayengi
              className="w-full text-sm text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-indigo-600 file:text-white hover:file:bg-indigo-500 file:cursor-pointer bg-slate-950 border border-slate-800 rounded-xl p-2 focus:outline-none focus:border-indigo-500 transition-colors disabled:opacity-40"
            />
          </div>

          {/* Caption Input Wrapper */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300 block">
              Caption
            </label>
            <input
              type="text"
              name="caption"
              placeholder="What's on your mind?..."
              required
              disabled={loading}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition-colors text-sm disabled:opacity-40"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl shadow-lg shadow-indigo-600/10 active:scale-[0.99] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Please wait..." : "Publish Post"}
          </button>
          <Link
            to="/feed"
            className="px-4 w-full py-2.5 justify-center text-sm font-medium text-slate-300 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 rounded-xl shadow-md active:scale-[0.98] transition-all duration-200 inline-flex items-center gap-4
            
            "
          >
            {/* Left Arrow Icon Back jaane ke liye */}
            <svg
              xmlns="http://w3.org"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-4 h-4 text-slate-400"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
              />
            </svg>
            Back to Feed
          </Link>
        </form>
      </div>
    </div>
  );
};

export default Createpost;
