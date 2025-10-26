"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { IoIosLogOut } from "react-icons/io";

export default function Navbar() {
  const router = useRouter();
  const [user, setUser] = useState<UserType | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setUser(null);
    router.push("/login");
  };

  return (
    <nav className="bg-white/95 backdrop-blur-sm border-b border-gray-200/50 shadow-lg sticky top-4 mx-4 rounded-lg z-50">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        <div className="flex justify-between items-center h-14 sm:h-16 md:h-18 lg:h-20">
          <h1 className="text-lg sm:text-xl md:text-2xl lg:text-2xl xl:text-3xl font-extrabold truncate text-[#4A90E2]">
            MyJournal
          </h1>
          {user ? (
            <div className="flex items-center gap-1 sm:gap-2 md:gap-3 lg:gap-4 relative">
              <div className="relative flex items-center group">
                <div className="overflow-hidden text-xs sm:text-sm md:text-base font-medium text-gray-700 whitespace-nowrap transition-all duration-300 ease-out transform group-hover:translate-x-0 -translate-x-full opacity-0 group-hover:opacity-100 mr-2 sm:mr-3">
                  {user.name}
                </div>
                <div className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 lg:w-11 lg:h-11 rounded-full flex items-center justify-center text-white font-semibold text-xs sm:text-sm md:text-base cursor-pointer flex-shrink-0 transition-all duration-200 hover:scale-105 bg-[#4A90E2]">
                  {user.name.charAt(0).toUpperCase()}
                </div>
              </div>
              <button
                className="flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 lg:w-10 lg:h-10 text-red-600 hover:text-red-700 bg-[#c8c8c840] hover:bg-red-50 rounded-md transition-all duration-200 hover:scale-105 cursor-pointer"
                aria-label="Logout"
                onClick={handleLogout}
              >
                <IoIosLogOut className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
              <a
                href="/signup"
                className="text-xs sm:text-sm md:text-base font-medium px-2 sm:px-3 md:px-4 py-1 sm:py-2 rounded-md transition-colors whitespace-nowrap hover:bg-blue-50 text-[#4A90E2]"
              >
                SignUp
              </a>
              <a
                href="/login"
                className="text-xs sm:text-sm md:text-base font-medium px-2 sm:px-3 md:px-4 py-1 sm:py-2 rounded-md text-white transition-colors whitespace-nowrap hover:opacity-90 bg-[#4A90E2]"
              >
                Login
              </a>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
