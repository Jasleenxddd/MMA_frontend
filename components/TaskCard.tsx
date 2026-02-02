import { Paperclip, MessageSquare } from "lucide-react";
import Image from "next/image";

type KanbanCardProps = {
  card: {
    status: string;
    priority: string;
    title: string;
    desc: string;
    files: number;
    comments: number;
  };
};

export default function KanbanCard({ card }: KanbanCardProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm">
      
      {/* Badges */}
      <div className="flex items-center gap-2 mb-3">
        <span className="text-xs px-2 py-0.5 rounded-full bg-orange-50 text-orange-600">
          {card.status}
        </span>
        <span className="text-xs px-2 py-0.5 rounded-full bg-purple-50 text-purple-600">
          {card.priority}
        </span>
      </div>

      {/* Title */}
      <h4 className="text-sm font-semibold text-gray-900 mb-1">
        {card.title}
      </h4>

      {/* Description */}
      <p className="text-xs text-gray-500 mb-4">
        {card.desc}
      </p>

      {/* Footer */}
      <div className="flex items-center justify-between">
        
        {/* Avatar */}
        <div>
          <Image
            src="/avatar.png"   // ✅ put avatar.png inside /public
            alt="User avatar"
            width={24}
            height={24}
            className="rounded-full border-2 border-white"
          />
        </div>

        {/* Meta */}
        <div className="flex items-center gap-3 text-gray-400 text-xs">
          <div className="flex items-center gap-1">
            <Paperclip size={14} />
            {card.files}
          </div>
          <div className="flex items-center gap-1">
            <MessageSquare size={14} />
            {card.comments}
          </div>
        </div>
      </div>
    </div>
  );
}
