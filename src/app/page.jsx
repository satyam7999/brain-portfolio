"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const techStack = ["Next.js", "React", "Tailwind CSS", "UI/UX Design"];

const Homepage = () => {
  return (
    <motion.div
      className="min-h-[calc(100vh-5rem)] flex flex-col justify-between max-w-7xl mx-auto px-4 sm:px-8 md:px-12 lg:px-16 py-10 lg:py-14"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {/* Main Hero Grid */}
      <div className="flex-1 flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-16 my-auto">
        {/* Text Column */}
        <div className="w-full lg:w-7/12 flex flex-col items-start gap-7">
          {/* Status Pill */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="inline-flex items-center gap-2.5 rounded-full bg-[#121216]/90 border border-white/10 px-4 py-1.5 backdrop-blur-md"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
            </span>
            <span className="text-xs sm:text-sm font-medium text-[#A1A1AA]">
              Available for Projects &amp; Opportunities
            </span>
          </motion.div>

          {/* Display Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.55 }}
            className="font-heading text-4xl sm:text-5xl md:text-6xl xl:text-[4.25rem] font-bold tracking-tight leading-[1.08] text-[#FAFAFA]"
          >
            Crafting Digital Experiences,{" "}
            <span className="bg-gradient-to-r from-[#FAFAFA] via-[#A5B4FC] to-[#6366F1] bg-clip-text text-transparent">
              Designing Tomorrow.
            </span>
          </motion.h1>

          {/* Bio Copy */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.55 }}
            className="text-base sm:text-lg text-[#A1A1AA] leading-relaxed max-w-xl"
          >
            I&apos;m Satyam Saxena, a Web Developer specializing in turning
            complex problems into fast, intuitive, and visually refined digital
            products.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.55 }}
            className="flex flex-wrap items-center gap-4 pt-1"
          >
            <Link
              href="/portfolio"
              className="group inline-flex items-center gap-2.5 rounded-xl bg-[#FAFAFA] text-[#09090B] px-6 py-3.5 text-sm sm:text-base font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:bg-white shadow-[0_0_28px_rgba(99,102,241,0.35)]"
            >
              <span>View My Work</span>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                />
              </svg>
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm sm:text-base font-medium text-[#FAFAFA] backdrop-blur-md transition-all duration-200 hover:bg-white/10 hover:border-white/25 hover:-translate-y-0.5"
            >
              Contact Me
            </Link>
          </motion.div>
        </div>

        {/* Portrait Column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.25, duration: 0.65, ease: "easeOut" }}
          className="w-full lg:w-5/12 flex justify-center lg:justify-end"
        >
          <div className="relative w-[280px] h-[350px] sm:w-[340px] sm:h-[425px] lg:w-[400px] lg:h-[500px]">
            {/* Ambient Indigo & Champagne Glow */}
            <div
              aria-hidden="true"
              className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-[#6366F1]/25 via-transparent to-[#E5C158]/15 blur-2xl opacity-80"
            />

            {/* Editorial Portrait Frame */}
            <div className="relative h-full w-full rounded-3xl overflow-hidden border border-white/10 bg-[#121216] shadow-2xl">
              <Image
                src="/satyam01.jpeg"
                alt="Satyam Saxena"
                fill
                priority
                sizes="(max-width: 640px) 320px, (max-width: 1024px) 360px, 400px"
                className="object-cover object-top"
              />
              {/* Smooth Dark Bottom Fade */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#09090B] via-[#09090B]/35 to-transparent"
              />
              {/* Subtle Champagne Detail */}
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
                <div>
                  <p className="font-heading text-sm font-semibold text-[#FAFAFA]">
                    Satyam Saxena
                  </p>
                  <p className="text-xs text-[#A1A1AA]">
                    Frontend &amp; Full-Stack Engineer
                  </p>
                </div>
                <span className="rounded-full border border-[#E5C158]/30 bg-[#E5C158]/10 px-2.5 py-1 text-[11px] font-medium text-[#E5C158]">
                  Portfolio
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Hero Tech-Stack Strip */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs sm:text-sm text-[#A1A1AA]"
      >
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <span className="uppercase tracking-widest text-[11px] font-semibold text-[#E5C158]">
            Core Stack
          </span>
          <span className="text-white/20">|</span>
          {techStack.map((item, idx) => (
            <span key={item} className="inline-flex items-center gap-3">
              <span className="text-[#FAFAFA]/85 font-medium">{item}</span>
              {idx < techStack.length - 1 && (
                <span className="text-white/25">&bull;</span>
              )}
            </span>
          ))}
        </div>
        <span className="text-xs text-[#A1A1AA]/80">
          Crafted with precision &amp; performance
        </span>
      </motion.div>
    </motion.div>
  );
};

export default Homepage;
