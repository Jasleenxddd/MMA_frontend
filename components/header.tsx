"use client";

import Image from "next/image";
import { Star, ChevronDown } from "lucide-react";

/* ---------- Main Component ---------- */
export default function ProjectHeader() {
  return (
    <div className="px-6 pt-4">
      {/* Card Container */}
      <div className="bg-white  px-6 py-5 shadow-sm border border-gray-100">
        
        {/* Top Row */}
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-3">
            
            {/* Project Icon */}
            <div className="w-8 h-8 rounded-md flex items-center justify-center overflow-hidden">
              <Image
                src="/lgooo.png"
                alt="Project Icon"
                width={24}
                height={24}
                className="object-contain"
              />
            </div>

            {/* Title + Description */}
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-[20px] font-semibold text-gray-900">
                  Project Management
                </h1>

                {/* Dropdown Arrow */}
                <ChevronDown size={16} className="text-gray-500" />

                {/* Star */}
                <Star size={14} className="text-gray-400" />

                {/* Status */}
                <span className="text-xs font-medium text-orange-600 bg-orange-100 px-2 py-0.5 rounded-full">
                  ● On track
                </span>
              </div>

              <p className="text-sm text-gray-500 mt-1 max-w-2xl">
                Coordinate tasks, teams, and timelines to successfully deliver projects.
              </p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-6 mt-5 text-sm border-b border-gray-100">
          <Tab
            label="Overview"
            imageSrc="/icons/overview.png"
          />
          <Tab
            label="Lists"
            imageSrc="/icons/list.png"
          />
          <Tab
            label="Board"
            imageSrc="/icons/board.png"
            active
          />
          <Tab
            label="Calendar"
            imageSrc="/icons/Calendar.png"
          />
          <Tab
            label="Workflow"
            imageSrc="/icons/workflow.png"
          />
        </div>
      </div>
    </div>
  );
}

/* ---------- Tab Component ---------- */
type TabProps = {
  label: string;
  imageSrc: string;
  active?: boolean;
};

function Tab({ label, imageSrc, active = false }: TabProps) {
  return (
    <button
      className={`flex items-center gap-2 pb-3 transition ${
        active
          ? "text-black border-b-2 border-orange-500 font-medium"
          : "text-gray-500 hover:text-gray-900"
      }`}
    >
      <Image
        src={imageSrc}
        alt={label}
        width={18}
        height={18}
        className="object-contain"
      />
      {label}
    </button>
  );
}
