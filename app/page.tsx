import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/Topbar";
import KanbanBoard from "@/components/Board";
import ProjectHeader from "@/components/header";
import BoardToolbar from "@/components/toolbar";

export default function DashboardPage() {
  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex flex-col flex-1 min-w-0">
        {/* Topbar must NEVER be clipped */}
        <Topbar />

        {/* Scrollable content area */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden bg-gray-50">
          <ProjectHeader />
          <BoardToolbar />

          {/* Horizontal scroll ONLY for board */}
          <div className="overflow-x-auto">
            <KanbanBoard />
          </div>
        </div>
      </div>
    </div>
  );
}
