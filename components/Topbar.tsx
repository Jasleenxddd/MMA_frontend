"use client";

import Image from "next/image";
import { Search, Bell } from "lucide-react";

export default function Topbar() {
  return (
    <div className="w-full h-14 bg-[#1E1B6D] flex items-center px-6">
      
      {/* LEFT: SEARCH */}
      <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-lg w-[320px]">
        <Search size={16} className="text-white/70" />
        <input
          type="text"
          placeholder="Search..."
          className="bg-transparent outline-none text-sm text-white placeholder-white/60 w-full"
        />
      </div>

      {/* RIGHT */}
      <div className="ml-auto flex items-center gap-4">
        
        {/* Notification */}
        <button className="relative">
          <Bell size={18} className="text-white" />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-orange-500 rounded-full" />
        </button>

        {/* Profile */}
        <div className="flex items-center gap-2 cursor-pointer">
          <Image
            src="/avatar.png"
            alt="user"
            width={28}
            height={28}
            className="rounded-full"
          />
          <span className="text-sm text-white font-medium">Maxbert</span>
        </div>
      </div>
    </div>
  );
}
