"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

const NavLink = ({ link }) => {
  const pathName = usePathname();
  const isActive = pathName === link.url;

  return (
    <Link
      href={link.url}
      className={`relative px-3.5 py-1.5 rounded-lg text-sm font-medium transition-colors duration-200 ${
        isActive ? "text-[#FAFAFA]" : "text-[#A1A1AA] hover:text-[#FAFAFA]"
      }`}
    >
      {isActive && (
        <motion.span
          layoutId="navbar-active-pill"
          transition={{ type: "spring", stiffness: 380, damping: 32 }}
          className="absolute inset-0 rounded-lg bg-white/10 border border-white/10"
        />
      )}
      <span className="relative z-10">{link.title}</span>
    </Link>
  );
};

export default NavLink;
