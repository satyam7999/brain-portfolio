"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

const items = [
  {
    id: 1,
    accent: "from-[#6366F1]/15 via-transparent to-transparent",
    title: "React Commerce",
    desc: "Delve into building a responsive e-commerce application. You'll integrate with external APIs, manage state, and handle CRUD operations with Firebase, gaining skills in NoSQL databases and Redux for state management.",
    img: "https://images.pexels.com/photos/18073372/pexels-photo-18073372/free-photo-of-young-man-sitting-in-a-car-on-a-night-street.jpeg?auto=compress&cs=tinysrgb&w=1600&lazy=load",
    link: "https://www.linkedin.com/in/satyam-saxena-b8289a21b/",
  },
  {
    id: 2,
    accent: "from-[#E5C158]/10 via-transparent to-transparent",
    title: "Next.js Medium Blog",
    desc: "Creating a React blog involves integrating React for the frontend with a backend solution (like Express) and a database (such as PostgreSQL) for storing and managing content.",
    img: "https://images.pexels.com/photos/18023772/pexels-photo-18023772/free-photo-of-close-up-of-a-person-holding-a-wristwatch.jpeg?auto=compress&cs=tinysrgb&w=1600&lazy=load",
    link: "https://www.linkedin.com/in/satyam-saxena-b8289a21b/",
  },
  {
    id: 3,
    accent: "from-[#818CF8]/15 via-transparent to-transparent",
    title: "Next.js Portfolio",
    desc: "Throughout the development process, remember to focus on creating a portfolio that reflects your unique style and showcases your projects effectively. Use this project as an opportunity to demonstrate your React skills, creativity, and attention to detail.",
    img: "https://images.pexels.com/photos/6894528/pexels-photo-6894528.jpeg?auto=compress&cs=tinysrgb&w=1600&lazy=load",
    link: "https://www.linkedin.com/in/satyam-saxena-b8289a21b/",
  },
  {
    id: 4,
    accent: "from-[#6366F1]/12 via-transparent to-transparent",
    title: "Car Rental Site",
    desc: "For a car rental website, the focus is on providing a seamless user experience with features like searching, comparing, and reserving cars from a wide selection that varies in make, model, size, and price.",
    img: "https://images.pexels.com/photos/18540208/pexels-photo-18540208/free-photo-of-wood-landscape-water-hill.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    link: "https://www.linkedin.com/in/satyam-saxena-b8289a21b/",
  },
];

const PortfolioPage = () => {
  const ref = useRef();

  const { scrollYProgress } = useScroll({ target: ref });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-80%"]);

  return (
    <motion.div
      className="h-full"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="h-[600vh] relative" ref={ref}>
        <div className="w-full h-[calc(100vh-5rem)] flex flex-col items-center justify-center gap-4 px-4 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E5C158]">
            Selected Projects
          </span>
          <h1 className="font-heading text-6xl sm:text-7xl md:text-8xl font-bold tracking-tight text-[#FAFAFA]">
            My Works
          </h1>
          <p className="text-sm sm:text-base text-[#A1A1AA] max-w-md">
            Scroll down to explore featured applications, interfaces, and
            full-stack builds.
          </p>
        </div>

        <div className="sticky top-0 flex h-screen items-center overflow-hidden pt-20">
          <motion.div style={{ x }} className="flex w-max">
            <div className="h-screen w-screen shrink-0 flex items-center justify-center bg-transparent" />
            {items.map((item) => (
              <div
                className={`h-screen w-screen shrink-0 flex items-center justify-center bg-gradient-to-br ${item.accent} px-4`}
                key={item.id}
              >
                <div className="flex flex-col gap-6 bg-[#121216]/90 border border-white/10 backdrop-blur-md rounded-3xl p-6 sm:p-8 lg:p-10 max-w-2xl w-full shadow-2xl">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs font-semibold uppercase tracking-widest text-[#E5C158]">
                      0{item.id} / Featured
                    </span>
                    <span className="h-2 w-2 rounded-full bg-[#6366F1]" />
                  </div>
                  <h2 className="font-heading text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#FAFAFA]">
                    {item.title}
                  </h2>
                  <div className="relative w-full h-52 sm:h-64 lg:h-80 rounded-2xl overflow-hidden border border-white/10">
                    <Image
                      src={item.img}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 90vw, 640px"
                      className="object-cover"
                    />
                  </div>
                  <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                    {item.desc}
                  </p>
                  <div className="flex justify-end pt-2">
                    <Link
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-[#FAFAFA] text-[#09090B] px-5 py-2.5 text-sm font-semibold transition-all hover:bg-white hover:-translate-y-0.5 shadow-[0_0_20px_rgba(99,102,241,0.3)]"
                    >
                      See Demo
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      <div className="w-full h-screen flex flex-col gap-12 items-center justify-center text-center px-4">
        <h2 className="font-heading text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-[#FAFAFA]">
          Do you have a project?
        </h2>
        <div className="relative">
          <motion.svg
            animate={{ rotate: 360 }}
            transition={{ duration: 8, ease: "linear", repeat: Infinity }}
            viewBox="0 0 300 300"
            className="w-64 h-64 md:w-[420px] md:h-[420px]"
          >
            <defs>
              <path
                id="circlePath"
                d="M 150, 150 m -60, 0 a 60,60 0 0,1 120,0 a 60,60 0 0,1 -120,0 "
              />
            </defs>
            <text fill="#A1A1AA">
              <textPath href="#circlePath" className="text-lg tracking-wider">
                Front-end Developer and UI Designer...
              </textPath>
            </text>
          </motion.svg>
          <Link
            href="/contact"
            className="w-20 h-20 md:w-28 md:h-28 absolute top-0 left-0 right-0 bottom-0 m-auto bg-[#FAFAFA] text-[#09090B] font-heading font-bold rounded-full flex items-center justify-center transition-transform hover:scale-105 shadow-[0_0_30px_rgba(99,102,241,0.4)]"
          >
            Hire Me
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default PortfolioPage;
