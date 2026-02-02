import { Paperclip, MessageSquare } from "lucide-react";
import Image from "next/image";

type TaskCardProps = {
  card: {
    status: string;
    priority: "High" | "Low";
    title: string;
    desc: string;
    comments: number;
    files: number;
  };
};

export default function TaskCard({ card }: TaskCardProps) {
  return (
    <div className="bg-white rounded-lg border border-gray-100 p-4 shadow-sm">
      
      {/* Tags */}
      <div className="flex items-center gap-2 mb-2">
        <span className="text-xs px-2 py-0.5 rounded-full bg-orange-100 text-orange-600">
          {card.status}
        </span>

        <span
          className={`text-xs px-2 py-0.5 rounded-full ${
            card.priority === "High"
              ? "bg-purple-100 text-purple-600"
              : "bg-yellow-100 text-yellow-600"
          }`}
        >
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

      {/* Footer */}
      <div className="flex items-center justify-between mt-4">
        
        {/* Avatars */}
        <div className="flex -space-x-2">
          <Image src="/avatar.png" alt="user" width={28} height={28} className="rounded-full border" />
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
