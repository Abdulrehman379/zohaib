"use client"
import React, { useState } from "react"

const Page: React.FC = () => {
  const [activePage, setActivePage] = useState<"home" | "about" | "services" | "contact">("home")

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-blue-100 to-blue-200 text-gray-800 font-sans flex flex-col">
      
      {/* Navbar */}
      <header className="bg-blue-800 shadow-md fixed top-0 w-full z-10">
        <nav className="flex justify-center gap-10 p-5 text-lg font-semibold">
          {["home", "about", "services", "contact"].map((p) => (
            <button
              key={p}
              onClick={() => setActivePage(p as any)}
              className={`${
                activePage === p ? "text-white border-b-2 border-white" : "text-blue-200"
              } hover:text-white transition`}
            >
              {p.charAt(0).toUpperCase() + p.slice(1)}
            </button>
          ))}
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1 pt-28 px-8">
        
        {/* Home Page */}
        {activePage === "home" && (
          <section className="max-w-5xl mx-auto text-center space-y-8">
            <h1 className="text-5xl font-extrabold text-blue-900">Abdul Rehman's Blue Ocean</h1>
            <p className="text-lg text-gray-700 leading-relaxed">
              A professional website built with Next.js 15 and Tailwind CSS, inspired by the calm and depth of the ocean.
            </p>
            <img
              src="/bhatti.jpg"
              alt="Abdul Rehman"
              className="mx-auto rounded-2xl shadow-2xl w-[300px] h-[350px] object-cover border-4 border-blue-300 hover:scale-105 transition"
            />
            <p className="text-gray-600 leading-relaxed">
              Blue represents trust, stability, and depth. Abdul Rehman creates digital experiences that feel both calm and powerful, just like the ocean.
            </p>
            <button className="bg-blue-700 text-white px-8 py-3 rounded-lg shadow hover:bg-blue-900 transition">
              Explore More
            </button>
          </section>
        )}

        {/* About Page */}
        {activePage === "about" && (
          <section className="max-w-4xl mx-auto space-y-6 text-center">
            <h2 className="text-4xl font-bold text-blue-900">About Us</h2>
            <p className="text-gray-700 leading-relaxed">
              Abdul Rehman specializes in creating clean and scalable websites.  
              With ocean-inspired designs, his work blends creativity and stability.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Next.js ensures performance, while Tailwind CSS keeps the design elegant and modern.
            </p>
          </section>
        )}

        {/* Services Page */}
        {activePage === "services" && (
          <section className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6 text-center">
            <div className="bg-white p-6 rounded-lg shadow hover:shadow-xl transition">
              <h3 className="text-xl font-bold text-blue-800">Web Development</h3>
              <p className="mt-3 text-gray-600">Fast, responsive, and SEO-friendly websites using Next.js.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow hover:shadow-xl transition">
              <h3 className="text-xl font-bold text-blue-800">UI/UX Design</h3>
              <p className="mt-3 text-gray-600">Beautiful and intuitive designs that provide smooth user experiences.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow hover:shadow-xl transition">
              <h3 className="text-xl font-bold text-blue-800">Brand Strategy</h3>
              <p className="mt-3 text-gray-600">Building strong digital identities that stand out in the crowd.</p>
            </div>
          </section>
        )}

        {/* Contact Page */}
        {activePage === "contact" && (
          <section className="max-w-3xl mx-auto space-y-6 text-center">
            <h2 className="text-4xl font-bold text-blue-900">Contact Me</h2>
            <p className="text-gray-700">Let’s connect and work on your next big idea!</p>
            <form className="mt-6 space-y-4">
              <input type="text" placeholder="Your Name" className="w-full p-3 border rounded"/>
              <input type="email" placeholder="Your Email" className="w-full p-3 border rounded"/>
              <textarea placeholder="Your Message" className="w-full p-3 border rounded"></textarea>
              <button className="bg-blue-700 text-white px-8 py-3 rounded-lg shadow hover:bg-blue-900 transition">
                Send Message
              </button>
            </form>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-blue-800 text-blue-200 text-center py-6 text-sm">
        © {new Date().getFullYear()} Abdul Rehman | Blue Ocean Theme.
      </footer>
    </div>
  )
}

export default Page
