"use client";

import { Plus, MoreHorizontal, MessageSquare, Paperclip } from "lucide-react";
import Image from "next/image";

/* ---------- TYPES ---------- */

type Card = {
  status: string;
  priority: "High" | "Low";
  title: string;
  desc: string;
  comments: number;
  files: number;
};

type ColumnType = {
  title: string;
  count: number;
  color: "orange" | "red" | "blue";
  cards: Card[];
};

/* ---------- DATA (UPDATED) ---------- */

const columns: ColumnType[] = [
  {
    title: "To do",
    count: 2,
    color: "orange",
    cards: [
      {
        status: "Not Started",
        priority: "High",
        title: "Travel planner website design",
        desc: "Create page where there is...",
        comments: 12,
        files: 3,
      },
      {
        status: "In Research",
        priority: "Low",
        title: "Full Website design for SaaS w...",
        desc: "Create page where there is...",
        comments: 12,
        files: 3,
      },
    ],
  },

  {
    title: "In Progress",
    count: 3,
    color: "orange",
    cards: [
      {
        status: "In Research",
        priority: "High",
        title: "Travel planner website design",
        desc: "Create page where there is...",
        comments: 12,
        files: 3,
      },
      {
        status: "In Research",
        priority: "Low",
        title: "Full Website design for SaaS w...",
        desc: "Create page where there is...",
        comments: 12,
        files: 3,
      },
      {
        status: "In Research",
        priority: "Low",
        title: "Full Website design for SaaS...",
        desc: "Create page where there is...",
        comments: 12,
        files: 3,
      },
    ],
  },

  {
    title: "In Reviewed",
    count: 4,
    color: "orange",
    cards: [
      {
        status: "In Reviewed",
        priority: "High",
        title: "Travel planner website design",
        desc: "Create page where there is...",
        comments: 12,
        files: 3,
      },
      {
        status: "In Reviewed",
        priority: "Low",
        title: "Full Website design for SaaS...",
        desc: "Create page where there is...",
        comments: 12,
        files: 3,
      },
      {
        status: "In Reviewed",
        priority: "Low",
        title: "Full Website design for SaaS...",
        desc: "Create page where there is...",
        comments: 12,
        files: 3,
      },
      {
        status: "In Reviewed",
        priority: "Low",
        title: "Full Website design for SaaS...",
        desc: "Create page where there is...",
        comments: 12,
        files: 3,
      },
    ],
  },

  {
    title: "Completed",
    count: 1,
    color: "blue",
    cards: [
      {
        status: "Completed",
        priority: "High",
        title: "Travel planner website design",
        desc: "Create page where there is...",
        comments: 12,
        files: 3,
      },
    ],
  },
];

/* ---------- MAIN COMPONENT ---------- */

export default function KanbanBoard() {
  return (
    <div className="px-6 pb-10 overflow-x-auto">
      <div className="grid grid-cols-4 gap-6 min-w-[1200px]">
        {columns.map((col, idx) => (
          <Column key={idx} column={col} />
        ))}
      </div>
    </div>
  );
}

/* ---------- COLUMN ---------- */

function Column({ column }: { column: ColumnType }) {
  const isBlue = column.color === "blue";

  return (
    <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
      <div
        className={`flex items-center justify-between mb-4 px-3 py-2 rounded-lg ${
          isBlue ? "bg-[#F8FAFB]" : "bg-[#FBF8F8]"
        }`}
      >
        <div className="flex items-center gap-2">
          <span
            className={`w-2 h-2 rounded-full ${
              isBlue ? "bg-blue-400" : "bg-orange-400"
            }`}
          />
          <h3 className="text-sm font-semibold text-gray-900">
            {column.title}
          </h3>
          <span
  className={`text-xs font-medium px-2 py-0.5 rounded-full shadow-sm ${
    isBlue
      ? "bg-blue-50 text-blue-600 shadow-blue-100"
      : "bg-orange-50 text-orange-600 shadow-orange-100"
  }`}
>
  {column.count}
</span>

        </div>

        <div className="flex items-center gap-2 text-gray-400">
          <Plus size={16} />
          <MoreHorizontal size={16} />
        </div>
      </div>

      <div className="space-y-4">
        {column.cards.map((card, idx) => (
          <CardItem key={idx} card={card} />
        ))}
      </div>
    </div>
  );
}

/* ---------- CARD ---------- */
function CardItem({ card }: { card: Card }) {
  const isNotStarted = card.status === "Not Started";
  const isInResearch = card.status === "In Research";

  return (
    <div className="bg-white rounded-lg border border-gray-100 p-4 shadow-sm">
      
      {/* Tags */}
      <div className="flex items-center gap-2 mb-2">
        {/* Status */}
        <span
          className={`flex items-center gap-1 text-xs px-2 py-0.5 rounded-full ${
            isNotStarted || isInResearch
              ? "bg-orange-50 text-orange-600"
              : "bg-blue-50 text-blue-600"
          }`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              isNotStarted || isInResearch
                ? "bg-orange-500"
                : "bg-blue-400"
            }`}
          />
          {card.status}
        </span>

        {/* Priority */}
        <span
          className={`flex items-center gap-1 text-xs px-2 py-0.5 rounded-full ${
            card.priority === "High"
              ? "bg-purple-50 text-purple-600"
              : "bg-yellow-50 text-yellow-600"
          }`}
        >
          <Image
            src={
              card.priority === "High"
                ? "/icons/purple.png"
                : "/icons/yellow.png"
            }
            alt="priority"
            width={12}
            height={12}
          />
          {card.priority}
        </span>
      </div>

      {/* Title */}
      <h4 className="text-sm font-semibold text-gray-900">
        {card.title}
      </h4>

      {/* Description */}
      <p className="text-sm text-gray-500 mt-1">
        {card.desc}
      </p>

      {/* 🔹 Horizontal Divider (NEW) */}
      <div className="border-t border-gray-200 my-4" />

      {/* Footer */}
      <div className="flex items-center justify-between">
        
        {/* Avatars */}
        <div className="flex -space-x-2">
          <Image
            src="/avatar.png"
            alt="user"
            width={36}
            height={36}
            className="rounded-full border"
          />
        </div>

        {/* Meta */}
        <div className="flex items-center gap-4 text-xs text-gray-500">
          <span className="flex items-center gap-1">
            <Paperclip size={14} /> {card.files}
          </span>
          <span className="flex items-center gap-1">
            <MessageSquare size={14} /> {card.comments}
          </span>
        </div>
      </div>
    </div>
  );
}
