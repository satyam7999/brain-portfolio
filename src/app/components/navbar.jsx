"use client";
import Link from "next/link";
import { useState } from "react";
import NavLink from "./navLink";
import { motion } from "framer-motion";

const links = [
  { url: "/", title: "Home" },
  { url: "/about", title: "About" },
  { url: "/portfolio", title: "Portfolio" },
  { url: "/contact", title: "Contact" },
];

const socialLinks = [
  {
    name: "GitHub",
    url: "https://github.com/satyam7999",
    external: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
  },
  {
    name: "Dribbble",
    url: "/",
    external: false,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="w-5 h-5">
        <circle cx="12" cy="12" r="10" />
        <path d="M19.13 5.09C15.22 9.14 10 10.44 2.25 10.94" />
        <path d="M21.75 12.84c-6.62-1.41-12.14 1-16.38 6.32" />
        <path d="M8.56 2.75c4.37 6 6 9.42 8 17.72" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    url: "/",
    external: false,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="w-5 h-5">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/satyam-saxena-b8289a21b/",
    external: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    ),
  },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const topVariants = {
    closed: { rotate: 0 },
    opened: { rotate: 45 },
  };

  const centerVariants = {
    closed: { opacity: 1 },
    opened: { opacity: 0 },
  };

  const bottomVariants = {
    closed: { rotate: 0 },
    opened: { rotate: -45 },
  };

  const listVariants = {
    closed: { x: "100vw" },
    opened: {
      x: 0,
      transition: {
        when: "beforeChildren",
        staggerChildren: 0.1,
      },
    },
  };

  const listItemVariants = {
    closed: { x: -12, opacity: 0 },
    opened: { x: 0, opacity: 1 },
  };

  return (
    <nav className="w-full h-full bg-[#09090B]/70 backdrop-blur-xl border-b border-white/10">
      <div className="h-full max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-8 md:px-12 lg:px-16">
        {/* Links */}
        <div className="hidden md:flex items-center gap-1 w-1/3">
          {links.map((link) => (
            <NavLink link={link} key={link.title} />
          ))}
        </div>

        {/* Brand Logo */}
        <div className="md:w-1/3 flex md:justify-center">
          <Link
            href="/"
            className="group inline-flex items-center gap-1.5 rounded-xl bg-[#121216] border border-white/10 px-2.5 py-1.5 text-sm font-heading font-semibold tracking-tight transition-colors hover:border-white/20"
          >
            <span className="text-[#FAFAFA]">Satyam</span>
            <span className="px-2 py-0.5 rounded-md bg-[#FAFAFA] text-[#09090B] font-bold transition-colors group-hover:bg-[#6366F1] group-hover:text-white">
              .Saxena
            </span>
          </Link>
        </div>

        {/* Social Links */}
        <div className="hidden md:flex items-center gap-4 w-1/3 justify-end">
          {socialLinks.map((social) => (
            <Link
              key={social.name}
              href={social.url}
              target={social.external ? "_blank" : undefined}
              rel={social.external ? "noopener noreferrer" : undefined}
              aria-label={social.name}
              className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/5 hover:scale-110 transition-all duration-200"
            >
              {social.icon}
            </Link>
          ))}
        </div>

        {/* Responsive Mobile Menu */}
        <div className="md:hidden">
          <button
            type="button"
            aria-label="Toggle navigation menu"
            className="w-8 h-6 flex flex-col justify-between z-50 relative"
            onClick={() => setOpen((prev) => !prev)}
          >
            <motion.div
              variants={topVariants}
              animate={open ? "opened" : "closed"}
              className="w-8 h-0.5 bg-[#FAFAFA] rounded origin-left"
            />
            <motion.div
              variants={centerVariants}
              animate={open ? "opened" : "closed"}
              className="w-8 h-0.5 bg-[#FAFAFA] rounded"
            />
            <motion.div
              variants={bottomVariants}
              animate={open ? "opened" : "closed"}
              className="w-8 h-0.5 bg-[#FAFAFA] rounded origin-left"
            />
          </button>

          {open && (
            <motion.div
              variants={listVariants}
              initial="closed"
              animate="opened"
              className="fixed inset-0 w-screen h-screen bg-[#09090B]/95 backdrop-blur-2xl text-[#FAFAFA] flex flex-col items-center justify-center gap-8 text-3xl font-heading font-semibold tracking-tight z-40"
            >
              {links.map((link) => (
                <motion.div variants={listItemVariants} key={link.title}>
                  <Link
                    href={link.url}
                    onClick={() => setOpen(false)}
                    className="hover:text-[#818CF8] transition-colors"
                  >
                    {link.title}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                variants={listItemVariants}
                className="flex items-center gap-5 pt-6 border-t border-white/10"
              >
                {socialLinks.map((social) => (
                  <Link
                    key={social.name}
                    href={social.url}
                    target={social.external ? "_blank" : undefined}
                    rel={social.external ? "noopener noreferrer" : undefined}
                    aria-label={social.name}
                    onClick={() => setOpen(false)}
                    className="p-2 text-zinc-400 hover:text-white transition-colors"
                  >
                    {social.icon}
                  </Link>
                ))}
              </motion.div>
            </motion.div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
