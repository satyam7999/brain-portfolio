"use client";

import { AnimatePresence, motion } from "framer-motion";
import Navbar from "./navbar";
import { usePathname } from "next/navigation";

const TransitionProvider = ({ children }) => {
  const pathName = usePathname();
  const routeLabel = pathName === "/" ? "home" : pathName.substring(1);

  return (
    <AnimatePresence mode="wait">
      <div
        key={pathName}
        className="w-full min-h-screen overflow-x-clip bg-transparent text-[#FAFAFA] relative"
      >
        {/* Page transition curtains */}
        <motion.div
          className="h-screen w-screen fixed bg-[#121216] border-b border-white/10 rounded-b-[80px] z-50 pointer-events-none"
          animate={{ height: "0vh" }}
          exit={{ height: "140vh" }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        />
        <motion.div
          className="fixed m-auto top-0 bottom-0 left-0 right-0 text-[#FAFAFA] font-heading text-5xl sm:text-7xl font-semibold tracking-tight capitalize cursor-default z-50 w-fit h-fit pointer-events-none"
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          {routeLabel}
        </motion.div>
        <motion.div
          className="h-screen w-screen fixed bg-[#121216] border-t border-white/10 rounded-t-[80px] bottom-0 z-40 pointer-events-none"
          initial={{ height: "140vh" }}
          animate={{ height: "0vh", transition: { delay: 0.45 } }}
        />

        {/* Sticky Glassmorphic Navbar */}
        <header className="sticky top-0 z-40 h-20">
          <Navbar />
        </header>

        {/* Page Content */}
        <main className="relative z-10 min-h-[calc(100vh-5rem)]">
          {children}
        </main>
      </div>
    </AnimatePresence>
  );
};

export default TransitionProvider;