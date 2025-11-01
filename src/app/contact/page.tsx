"use client";
import React, { useState } from "react";
import { Spotlight } from "@/components/ui/spotlight-new";


const page = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Message sent successfully!");
    setFormData({ name: "", email: "", message: "" });
  };
  return (
    <div className="min-h-screen bg-gray/50 flex flex-col md:flex-row justify-center items-center gap-10 px-6 py-16 mt-8">
      <Spotlight />
      {/* Left Side */}
      <div className="bg-white shadow-lg rounded-2xl p-7 max-w-md w-full">
        <h2 className="text-3xl font-semibold text-gray-800 mb-4">
          Contact Us
        </h2>
        <p className="text-gray-600 mb-6">
          We'd love to hear from you! Fill out the form below and we'll get back
          to you soon.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Message
            </label>
            <textarea
              name="message"
              rows="5"
              placeholder="Type your message here..."
              value={formData.message}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none"></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2.5 rounded-lg font-medium hover:bg-blue-700 transition-all duration-300">
            Send Message
          </button>
        </form>
      </div>

      {/* Right Side */}
      <div className="bg-blue-600 text-white p-8 rounded-2xl max-w-md w-full shadow-lg">
        <h3 className="text-2xl font-semibold mb-4">Get in Touch</h3>
        <p className="text-blue-100 mb-6">
          Have questions or feedback? Reach out to us through the details below.
        </p>

        <div className="space-y-3">
          <p>
            <span className="font-semibold">Email:</span>{" "}
            support@thesandwichclub.com
          </p>
          <p>
            <span className="font-semibold">Phone:</span> +91 98765 43210
          </p>
          <p>
            <span className="font-semibold">Address:</span> The Sandwich Club,
            Park Street, Kolkata
          </p>
        </div>
      </div>

     
    </div>
  );
};

export default page;
