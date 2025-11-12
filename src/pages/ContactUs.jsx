import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function ContactUs() {
  return (
    <motion.section
      className="page-section flex flex-col items-center justify-center text-center"
      initial={{opacity:0, y:15}}
      animate={{opacity:1, y:0}}
      exit={{opacity:0, y:-15}}
      transition={{duration:0.3, ease:"easeOut"}}
    >
      <div className="max-w-2xl w-full">
        <h1 className="text-3xl font-bold mb-4">Contact Us</h1>
        <p className="opacity-80 mb-10">
          Have questions or feedback? We'd love to hear from you!  
          Send us a message or connect with us on social media.
        </p>

        {/* Contact Form */}
        <form className="bg-white/70 dark:bg-neutral-900/50 border rounded-xl px-8 py-8 space-y-4 shadow-md">
          <input
            type="text"
            placeholder="Your Name"
            className="input-field"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="input-field"
          />
          <textarea
            placeholder="Your Message"
            rows="4"
            className="input-field resize-none"
          ></textarea>
          <button
            type="submit"
            className="btn-primary w-full"
          >
            Send Message
          </button>
        </form>

        {/* Social Media Links */}
        <div className="flex justify-center space-x-8 mt-10">
          <Link to="https://www.facebook.com" target="_blank" className="text-gray-500 hover:text-blue-600 transition transform hover:scale-110">
            <i className="fab fa-facebook fa-2x"></i>
          </Link>
          <Link to="https://twitter.com" target="_blank" className="text-gray-500 hover:text-sky-500 transition transform hover:scale-110">
            <i className="fab fa-x-twitter fa-2x"></i>
          </Link>
          <Link to="https://www.instagram.com" target="_blank" className="text-gray-500 hover:text-pink-500 transition transform hover:scale-110">
            <i className="fab fa-instagram fa-2x"></i>
          </Link>
        </div>
      </div>
    </motion.section>
  );
}
