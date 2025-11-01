import React from 'react'
import { HoverEffect } from "@/components/ui/card-hover-effect";

const page = () => {
  return (
    <div className="min-h-screen bg-black flex flex-col items-center px-6 py-16 mt-20">
      {/* Header Section */}
      <div className="text-center max-w-3xl mb-16">
        <h1 className="text-4xl md:text-5xl text-teal-600 font-bold tracking-wide mb-4">
          Join Our Upcoming Webinar
        </h1>
        <p className="text-white text-lg">
          Learn from experts and level up your skills with our live online session.
          Get insights, ask questions, and connect with professionals in your field.
        </p>
      </div>

      {/* Main Content */}
      <div className="flex flex-col md:flex-row bg-white rounded-2xl shadow-lg overflow-hidden max-w-5xl w-full">
        {/* Left: Image */}
        <div className="md:w-1/2">
          <img
            src="https://imgs.search.brave.com/Y65YDdGPbmWHVRcsLdq-ZeXefCKymq_5jPf5GQvnPSQ/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMTk2/MzI0OTgyMi9mci9w/aG90by95b3VuZy1i/ZWF1dGlmdWwtd29t/YW4taW4taGVhZHBo/b25lcy13b3JraW5n/LXdpdGgtbGFwdG9w/LWluc2lkZS1vZmZp/Y2UtYXQtd29ya3Bs/YWNlLWpveWZ1bC1h/bmQud2VicD9hPTEm/Yj0xJnM9NjEyeDYx/MiZ3PTAmaz0yMCZj/PUxhODk3V0pwSHNF/SUZYTlZzbmI4TEla/TlUzMzJlMVlDUWpD/Qi1xWklEWHc9"
            alt="Webinar"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right: Info */}
        <div className="md:w-1/2 p-8 flex flex-col justify-center">
          <h2 className="text-2xl font-semibold text-gray-800 mb-2">
            “Mastering AI & Web Development in 2025”
          </h2>
          <p className="text-gray-600 mb-4">
            Dive deep into AI-powered tools, Next.js, and the future of full-stack web
            development. Hosted by industry professionals.
          </p>

          <ul className="text-gray-700 space-y-2 mb-6">
            <li>📅 Date: 10th November 2025</li>
            <li>🕒 Time: 7:00 PM – 9:00 PM IST</li>
            <li>🎤 Speaker: Shayan Banik (Full Stack Developer & AI Enthusiast)</li>
          </ul>

          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-all duration-300">
            Register Now
          </button>
        </div>
      </div>

      {/* Past Webinars Section */}
      <div className="mt-20 text-center max-w-4xl">
        <h3 className="text-3xl font-bold text-white mb-6">
          Past Webinars
        </h3>
   <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: "Intro to React & State Management",
              date: "August 2025",
              img: "https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=800&q=80",
            },
            {
              title: "AI Tools for Developers",
              date: "September 2025",
              img: "https://images.unsplash.com/photo-1603791440384-56cd371ee9a7?auto=format&fit=crop&w=800&q=80",
            },
            {
              title: "Building Modern APIs with Node.js",
              date: "October 2025",
              img: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80",
            },
          ].map((webinar, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <img
                src={webinar.img}
                alt={webinar.title}
                className="w-full h-40 object-cover"
              />
              <div className="p-4">
                <h4 className="text-lg font-semibold text-gray-800">
                  {webinar.title}
                </h4>
                <p className="text-gray-500 text-sm">{webinar.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default page