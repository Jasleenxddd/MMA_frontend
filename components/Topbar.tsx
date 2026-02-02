import { Bell, Search } from "lucide-react";
import Image from "next/image";
export default function Topbar() {
  return (
    <header className="h-16 bg-[#1E1B6D] flex items-center justify-between px-6 text-white">
      {/* Search */}
      <div className="flex items-center gap-2 bg-white/10 px-3 py-2 rounded-lg w-80">
        <Search size={16} />
        <input
          placeholder="Search..."
          className="bg-transparent outline-none text-sm placeholder:text-white/60 w-full"
        />
      </div>

      {/* Right */}
      <div className="flex items-center gap-6">
<div className="relative w-[28px] h-[28px]">
  <Image
    src="/noti.png"   // put your image in /public
    alt="Notifications"
    fill
    className="object-contain"
  />
</div>
        <div className="flex items-center gap-2">
          <img
            src="https://i.pravatar.cc/32"
            className="w-8 h-8 rounded-full"
          />
          <span className="text-sm">Maxbert</span>
        </div>
      </div>
    </header>
  );
}
