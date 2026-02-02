import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/Topbar";
import KanbanBoard from "@/components/Board";
import ProjectHeader from "@/components/header";
import BoardToolbar from "@/components/toolbar";
export default function DashboardPage() {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />

      <div className="flex flex-col flex-1">
        <Topbar />
        <ProjectHeader/>
        <BoardToolbar/>
        <KanbanBoard />
      </div>
    </div>
  );
}
