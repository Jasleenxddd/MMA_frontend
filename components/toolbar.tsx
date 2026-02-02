"use client";

import Image from "next/image";
import { Search, ChevronDown } from "lucide-react";

export default function BoardToolbar() {
  return (
    <div className="w-full mt-3">
      {/* Full-width container */}
      <div className="px-6">
        <div className="flex items-center justify-between bg-[#F7F8FA] rounded-xl px-5 py-3">
          
          {/* LEFT CONTROLS */}
          <div className="flex items-center gap-3">
            
            {/* Group: Status */}
            <button className="flex items-center gap-2 px-4 py-2 rounded-full border border-gray-300 text-sm text-gray-700 bg-white hover:bg-gray-50 transition">
              <Image
                src="/icons/grpStatus.png"
                alt="Group"
                width={16}
                height={16}
              />
              <span>Group: Status</span>
            </button>

            {/* Columns */}
            <button className="flex items-center gap-2 px-4 py-2 rounded-full border border-gray-300 text-sm text-gray-700 bg-white hover:bg-gray-50 transition">
              <Image
                src="/icons/columns.png"
                alt="Columns"
                width={16}
                height={16}
              />
              <span>Columns</span>
            </button>
          </div>

          {/* RIGHT CONTROLS */}
          <div className="flex items-center gap-3">

            {/* Search */}
            <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-gray-300 bg-white text-sm text-gray-600 w-[240px]">
              <Search size={16} className="text-gray-400" />
              <input
                type="text"
                placeholder="Search Task..."
                className="outline-none bg-transparent w-full text-sm placeholder-gray-400"
              />
            </div>

            {/* All Project */}
            <button className="flex items-center gap-2 px-4 py-2 rounded-full border border-gray-300 bg-white text-sm text-gray-700 hover:bg-gray-50 transition">
              <span>All Project</span>
              <ChevronDown size={16} className="text-gray-500" />
            </button>

            {/* Filter */}
            <button className="flex items-center justify-center w-10 h-10 rounded-lg border border-gray-300 bg-white hover:bg-gray-50 transition">
              <Image
                src="/icons/filter.png"
                alt="Filter"
                width={18}
                height={18}
              />
            </button>

          </div>
        </div>
      </div>
    </div>
  );
}
