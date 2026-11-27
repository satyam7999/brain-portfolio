"use client";
import Brain from "../components/brain";
import { motion, useInView, useScroll } from "framer-motion";
import { useRef } from "react";

const skills = [
  "JavaScript",
  "TypeScript",
  "React.js",
  "Next.js",
  "SCSS",
  "Tailwind CSS",
  "MongoDB",
  "Figma",
  "Node.js",
  "Nest.js",
  "Express.js",
  "Angular",
  "GraphQL",
  "Apollo",
  "Redux",
  "Framer Motion",
  "Three.js",
  "WebGL",
  "Webpack",
  "Vite",
  "Docker",
  "AWS",
  "Firebase",
  "Git",
  "Xd",
];

const AboutPage = () => {
  const containerRef = useRef();
  const { scrollYProgress } = useScroll({ container: containerRef });

  const skillRef = useRef();
  const isSkillRefInView = useInView(skillRef, { margin: "-100px" });

  const experienceRef = useRef();
  const isExperienceRefInView = useInView(experienceRef, { margin: "-100px" });

  return (
    <motion.div
      className="h-[calc(100vh-5rem)]"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {/* CONTAINER */}
      <div
        className="h-full overflow-y-auto overflow-x-hidden lg:flex"
        ref={containerRef}
      >
        {/* TEXT CONTAINER */}
        <div className="p-4 sm:p-8 md:p-12 lg:p-20 xl:p-28 flex flex-col gap-24 md:gap-32 lg:gap-40 lg:w-2/3 lg:pr-0 xl:w-1/2">
          {/* BIOGRAPHY CONTAINER */}
          <div className="flex flex-col gap-10 justify-center">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E5C158]">
              Introduction
            </span>
            <h1 className="font-heading font-bold text-3xl sm:text-4xl tracking-tight text-[#FAFAFA]">
              BI<span className="text-[#6366F1]">O</span>GRAPHY
            </h1>
            <p className="text-base sm:text-lg text-[#A1A1AA] leading-relaxed">
              <span className="text-[#FAFAFA] font-semibold">Satyam</span>{" "}
              Saxena is a dedicated front-end developer with a passion for
              creating dynamic and user-friendly web applications. Specializing
              in ReactJS, Satyam has honed his skills in the art of crafting
              engaging user interfaces that not only meet but exceed user
              expectations.
            </p>
            <blockquote className="italic font-medium text-[#FAFAFA]/90 border-l-2 border-[#6366F1] pl-4 py-1">
              &ldquo;React.JS is my brush, and every line of code I write paints
              the future of digital experiences&rdquo;.
            </blockquote>

            {/* BIOGRAPHY SCROLL SVG */}
            <motion.svg
              initial={{ opacity: 0.3, y: 0 }}
              animate={{ opacity: 1, y: "10px" }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              width={44}
              height={44}
            >
              <path
                d="M5 15C5 16.8565 5.73754 18.6371 7.05029 19.9498C8.36305 21.2626 10.1435 21.9999 12 21.9999C13.8565 21.9999 15.637 21.2626 16.9498 19.9498C18.2625 18.6371 19 16.8565 19 15V9C19 7.14348 18.2625 5.36305 16.9498 4.05029C15.637 2.73754 13.8565 2 12 2C10.1435 2 8.36305 2.73754 7.05029 4.05029C5.73754 5.36305 5 7.14348 5 9V15Z"
                stroke="#A1A1AA"
                strokeWidth="1.25"
              />
              <path d="M12 6V14" stroke="#A1A1AA" strokeWidth="1.25" />
              <path d="M15 11L12 14L9 11" stroke="#A1A1AA" strokeWidth="1.25" />
            </motion.svg>
          </div>

          {/* SKILLS CONTAINER */}
          <div className="flex flex-col gap-10 justify-center" ref={skillRef}>
            <motion.h2
              initial={{ x: "-60px", opacity: 0 }}
              animate={isSkillRefInView ? { x: 0, opacity: 1 } : {}}
              transition={{ duration: 0.45 }}
              className="font-heading font-bold text-3xl sm:text-4xl tracking-tight text-[#FAFAFA]"
            >
              SKILLS
            </motion.h2>
            <motion.div
              initial={{ x: "-60px", opacity: 0 }}
              animate={isSkillRefInView ? { x: 0, opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex gap-3 flex-wrap"
            >
              {skills.map((skill) => (
                <div
                  key={skill}
                  className="rounded-lg px-3.5 py-2 text-sm cursor-default bg-[#121216] border border-white/10 text-[#FAFAFA] hover:border-[#6366F1]/60 hover:bg-[#6366F1]/10 transition-colors"
                >
                  {skill}
                </div>
              ))}
            </motion.div>

            {/* SKILL SCROLL SVG */}
            <motion.svg
              initial={{ opacity: 0.3, y: 0 }}
              animate={{ opacity: 1, y: "10px" }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              width={44}
              height={44}
            >
              <path
                d="M5 15C5 16.8565 5.73754 18.6371 7.05029 19.9498C8.36305 21.2626 10.1435 21.9999 12 21.9999C13.8565 21.9999 15.637 21.2626 16.9498 19.9498C18.2625 18.6371 19 16.8565 19 15V9C19 7.14348 18.2625 5.36305 16.9498 4.05029C15.637 2.73754 13.8565 2 12 2C10.1435 2 8.36305 2.73754 7.05029 4.05029C5.73754 5.36305 5 7.14348 5 9V15Z"
                stroke="#A1A1AA"
                strokeWidth="1.25"
              />
              <path d="M12 6V14" stroke="#A1A1AA" strokeWidth="1.25" />
              <path d="M15 11L12 14L9 11" stroke="#A1A1AA" strokeWidth="1.25" />
            </motion.svg>
          </div>

          {/* EXPERIENCE CONTAINER */}
          <div
            className="flex flex-col gap-10 justify-center pb-32"
            ref={experienceRef}
          >
            <motion.h2
              initial={{ x: "-60px", opacity: 0 }}
              animate={isExperienceRefInView ? { x: 0, opacity: 1 } : {}}
              transition={{ duration: 0.45 }}
              className="font-heading font-bold text-3xl sm:text-4xl tracking-tight text-[#FAFAFA]"
            >
              EXPERIENCE
            </motion.h2>
            <motion.div
              initial={{ x: "-60px", opacity: 0 }}
              animate={isExperienceRefInView ? { x: 0, opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex flex-col"
            >
              {/* EXPERIENCE ITEM 1 */}
              <div className="flex justify-between min-h-[12rem]">
                <div className="w-5/12 pb-6">
                  <div className="bg-[#121216] border border-white/10 p-3.5 font-heading font-semibold rounded-xl text-[#FAFAFA]">
                    FullStack Developer
                  </div>
                  <div className="pt-3 text-sm text-[#A1A1AA] leading-relaxed">
                    I led web development, offering expertise in JavaScript
                    frameworks.
                  </div>
                  <div className="py-2 text-[#E5C158] text-xs font-semibold tracking-wide">
                    2024 - Present
                  </div>
                  <div className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-xs font-medium text-[#A1A1AA] w-fit">
                    Freelancer
                  </div>
                </div>
                <div className="w-1/6 flex justify-center">
                  <div className="w-0.5 h-full bg-white/15 rounded relative">
                    <div className="absolute w-4 h-4 rounded-full ring-4 ring-[#6366F1] bg-[#09090B] -left-[7px] top-1" />
                  </div>
                </div>
                <div className="w-5/12" />
              </div>

              {/* EXPERIENCE ITEM 2 */}
              <div className="flex justify-between min-h-[12rem]">
                <div className="w-5/12" />
                <div className="w-1/6 flex justify-center">
                  <div className="w-0.5 h-full bg-white/15 rounded relative">
                    <div className="absolute w-4 h-4 rounded-full ring-4 ring-[#6366F1] bg-[#09090B] -left-[7px] top-1" />
                  </div>
                </div>
                <div className="w-5/12 pb-6">
                  <div className="bg-[#121216] border border-white/10 p-3.5 font-heading font-semibold rounded-xl text-[#FAFAFA]">
                    Frontend Developer
                  </div>
                  <div className="pt-3 text-sm text-[#A1A1AA] leading-relaxed">
                    I spearheaded React-based application development,
                    leveraging advanced skills.
                  </div>
                  <div className="py-2 text-[#E5C158] text-xs font-semibold tracking-wide">
                    2022 - 2024
                  </div>
                  <div className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-xs font-medium text-[#A1A1AA] w-fit">
                    Freelancer
                  </div>
                </div>
              </div>

              {/* EXPERIENCE ITEM 3 */}
              <div className="flex justify-between min-h-[11rem]">
                <div className="w-5/12 pb-6">
                  <div className="bg-[#121216] border border-white/10 p-3.5 font-heading font-semibold rounded-xl text-[#FAFAFA]">
                    Web Designer
                  </div>
                  <div className="pt-3 text-sm text-[#A1A1AA] leading-relaxed">
                    I provided web solutions, applying a range of technologies
                    to address client requirements.
                  </div>
                  <div className="py-2 text-[#E5C158] text-xs font-semibold tracking-wide">
                    2020 - 2021
                  </div>
                </div>
                <div className="w-1/6 flex justify-center">
                  <div className="w-0.5 h-full bg-white/15 rounded relative">
                    <div className="absolute w-4 h-4 rounded-full ring-4 ring-[#6366F1] bg-[#09090B] -left-[7px] top-1" />
                  </div>
                </div>
                <div className="w-5/12" />
              </div>
            </motion.div>
          </div>
        </div>

        {/* SVG CONTAINER */}
        <div className="hidden lg:block w-1/3 sticky top-0 z-20 xl:w-1/2">
          <Brain scrollYProgress={scrollYProgress} />
        </div>
      </div>
    </motion.div>
  );
};

export default AboutPage;
