"use client";
import { motion } from "framer-motion";
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

const ContactPage = () => {
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);
  const text = "Say Hello";

  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();
    setError(false);
    setSuccess(false);

    emailjs
      .sendForm(
        process.env.NEXT_PUBLIC_SERVICE_ID,
        process.env.NEXT_PUBLIC_TEMPLATE_ID,
        form.current,
        process.env.NEXT_PUBLIC_PUBLIC_KEY
      )
      .then(
        () => {
          setSuccess(true);
          form.current.reset();
        },
        () => {
          setError(true);
        }
      );
  };

  return (
    <motion.div
      className="min-h-[calc(100vh-5rem)] flex items-center"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 px-4 sm:px-8 md:px-12 lg:px-16 py-10">
        {/* TEXT CONTAINER */}
        <div className="w-full lg:w-1/2 flex flex-col items-center lg:items-start justify-center gap-4 text-center lg:text-left">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E5C158]">
            Get in Touch
          </span>
          <div className="font-heading text-5xl sm:text-6xl font-bold tracking-tight text-[#FAFAFA]">
            {text.split("").map((letter, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 1 }}
                animate={{ opacity: 0.35 }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  repeatType: "reverse",
                  delay: index * 0.1,
                }}
              >
                {letter}
              </motion.span>
            ))}
          </div>
          <p className="text-sm sm:text-base text-[#A1A1AA] max-w-md leading-relaxed">
            Have a project in mind or want to collaborate? Send a message
            directly and I&apos;ll get back to you promptly.
          </p>
        </div>

        {/* FORM CONTAINER */}
        <form
          onSubmit={sendEmail}
          ref={form}
          className="w-full lg:w-1/2 bg-[#121216]/90 border border-white/10 backdrop-blur-md rounded-2xl text-base sm:text-lg flex flex-col gap-6 justify-center p-6 sm:p-10 lg:p-12 shadow-2xl"
        >
          <span className="text-[#FAFAFA] font-medium">
            Dear Satyam Saxena,
          </span>
          <textarea
            rows={5}
            required
            placeholder="Tell me about your project..."
            className="bg-transparent border-b border-white/20 focus:border-[#6366F1] outline-none resize-none py-2 text-[#FAFAFA] placeholder:text-[#A1A1AA]/50 transition-colors"
            name="user_message"
          />
          <span className="text-[#FAFAFA] font-medium">
            My mail address is:
          </span>
          <input
            name="user_email"
            type="email"
            required
            placeholder="you@example.com"
            className="bg-transparent border-b border-white/20 focus:border-[#6366F1] outline-none py-2 text-[#FAFAFA] placeholder:text-[#A1A1AA]/50 transition-colors"
          />
          <span className="text-sm text-[#A1A1AA]">Regards</span>
          <button
            type="submit"
            className="bg-[#6366F1] hover:bg-[#818CF8] text-white rounded-xl font-semibold py-3.5 px-6 transition-all duration-200 hover:-translate-y-0.5 shadow-[0_0_24px_rgba(99,102,241,0.35)]"
          >
            Send Message
          </button>
          {success && (
            <span className="text-emerald-400 text-sm font-medium">
              Your message has been sent successfully!
            </span>
          )}
          {error && (
            <span className="text-rose-400 text-sm font-medium">
              Something went wrong! Please try again.
            </span>
          )}
        </form>
      </div>
    </motion.div>
  );
};

export default ContactPage;
