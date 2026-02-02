"use client";

import { useState } from "react";
import {
  LayoutDashboard,
  CheckSquare,
  Calendar,
  BarChart,
  Folder,
  ChevronDown,
  Users,
  Settings,
  Plus,
  FileText,
} from "lucide-react";
import Image from "next/image";

export default function Sidebar() {
  const [taskOpen, setTaskOpen] = useState(true);
  const [teamOpen, setTeamOpen] = useState(true);

  return (
    <aside className="w-60 bg-[#1E1B6D] text-white flex flex-col">
      
      {/* Logo */}
      <div className="px-6 py-6">
        <Image
          src="/logo.png"
          alt="Mark My Ad"
          width={150}
          height={50}
          priority
        />
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-6">

        {/* ---------------- Task Dashboard ---------------- */}
        <div>
          <button
            onClick={() => setTaskOpen(!taskOpen)}
            className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-white/10"
          >
            <div className="flex items-center gap-3">
              <LayoutDashboard size={18} />
              <span className="text-sm font-medium">Task Dashboard</span>
            </div>
            <ChevronDown
              size={16}
              className={`transition-transform ${taskOpen ? "rotate-180" : ""}`}
            />
          </button>

          {taskOpen && (
            <div className="mt-2 ml-7 space-y-2">
              <SubItem icon={<CheckSquare size={16} />} label="My Tasks" />
              <SubItem icon={<Calendar size={16} />} label="Task Calendar" />
              <SubItem icon={<BarChart size={16} />} label="Task Reports" />
              <SubItem icon={<Folder size={16} />} label="Task Portfolio" />
            </div>
          )}
        </div>

        {/* ---------------- Campaign Section ---------------- */}
        <div>
          <div className="flex items-center justify-between px-3 text-xs uppercase tracking-wide text-white/70">
            <span>Campaign</span>
            <Plus size={14} />
          </div>

          <div className="mt-3 space-y-2">
            <CampaignItem color="bg-teal-400" label="Campaign 1 - xyz" active />
            <CampaignItem color="bg-purple-400" label="Campaign 2 - xyz" />
            <CampaignItem color="bg-orange-400" label="Campaign 3 - xyz" />

            <div className="flex items-center justify-between px-3 py-2 rounded-lg hover:bg-white/10 cursor-pointer">
              <div className="flex items-center gap-3">
                <FileText size={16} />
                <span className="text-sm">Campaign - xyz</span>
              </div>
              <ChevronDown size={14} />
            </div>
          </div>
        </div>

        {/* ---------------- Team Section ---------------- */}
        <div>
          <div className="flex items-center justify-between px-3 text-xs uppercase tracking-wide text-white/70">
            <span>Team</span>
            <Plus size={14} />
          </div>

          <div className="mt-3 space-y-2">
            <button
              onClick={() => setTeamOpen(!teamOpen)}
              className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-white/10"
            >
              <div className="flex items-center gap-3">
                <Users size={16} />
                <span className="text-sm">All Team</span>
              </div>
              <ChevronDown
                size={14}
                className={`transition-transform ${teamOpen ? "rotate-180" : ""}`}
              />
            </button>

            {teamOpen && (
              <div className="ml-7">
                <CampaignItem color="bg-purple-400" label="Campaign 1 Team" />
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Bottom */}
      <div className="px-4 py-4 border-t border-white/10">
        <NavItem icon={<Settings size={18} />} label="Settings" />
      </div>
    </aside>
  );
}

/* ---------------- Reusable Components ---------------- */

function NavItem({
  icon,
  label,
}: {
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <div className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/10 cursor-pointer text-sm">
      {icon}
      {label}
    </div>
  );
}

function SubItem({
  icon,
  label,
}: {
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <div className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/10 cursor-pointer text-sm text-white/90">
      {icon}
      {label}
    </div>
  );
}

function CampaignItem({
  color,
  label,
  active = false,
}: {
  color: string;
  label: string;
  active?: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer ${
        active ? "bg-white/10" : "hover:bg-white/10"
      }`}
    >
      <span className={`w-3 h-3 rounded-full ${color}`} />
      <span className="text-sm">{label}</span>
    </div>
  );
}
