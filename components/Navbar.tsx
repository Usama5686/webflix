// compnents/Navbar.tsx

"use client";

import { usePathname } from "next/navigation";

import { useRouter } from "next/navigation";
import { createClient } from "../utils/supabase/client";
import { useEffect, useState } from "react";
import Image from "next/image";
const supabase = createClient();

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  const [isScrolled, setIsScrolled] = useState(false);

  // Check scroll position and update state
  const handleScroll = () => {
    if (window.scrollY > 50) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  };

  useEffect(() => {
    // Add event listener when component mounts
    window.addEventListener("scroll", handleScroll);

    // Remove event listener on cleanup
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []); // Empty dependency array ensures this runs only once

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/auth/login");
  };

  const navbarBackgroundClass = isScrolled
    ? "bg-black"
    : "bg-gradient-to-b from-gray-700 via-black/20 to-transparent";

  return (
    <nav
      className={`top-0 right-0 left-0 z-50 mx-auto flex transition-colors duration-300 ease-in-out ${pathname === "/" ? `fixed max-w-full bg-gradient-to-b from-gray-700 via-black/20 to-transparent px-6 py-3 sm:px-8 sm:py-5 lg:px-14 lg:py-8 xl:px-18 xl:py-10 ${navbarBackgroundClass} ` : `absolute max-w-[1220px] ${pathname === "/auth/login" && "bg-black"} px-8 py-8 sm:bg-transparent`} items-center justify-between text-white`}
    >
      <Image
        src="/Logo.webp"
        alt="Logo"
        width={120}
        height={40}
        priority
        className={pathname === "/" ? "h-4 w-auto sm:h-6 lg:h-8" : "h-8 w-auto"}
      />
      {pathname !== "/auth/login" && (
        <button
          onClick={handleLogout}
          className={`w-fit rounded bg-red-600 font-semibold transition hover:bg-red-700 ${pathname === "/" ? "px-2 py-1 text-[9px] sm:text-[14px] lg:px-4 lg:text-[20px]" : "px-4 py-2"}`}
        >
          {pathname === "/" ? "Log out" : "Sign In"}
        </button>
      )}
    </nav>
  );
}
