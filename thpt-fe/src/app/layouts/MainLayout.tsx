import { NavLink, Outlet } from "react-router-dom";

export default function MainLayout() {
  return (
    <div className="min-h-screen flex">
      <aside className="w-64 border-r p-4 space-y-3 bg-white">
        <div className="font-bold text-xl">THPT Exam</div>
        <nav className="flex flex-col gap-2">
          <NavLink to="/dashboard">Dashboard</NavLink>
          <NavLink to="/exams">Đề thi</NavLink>
          <NavLink to="/rooms">Phòng học</NavLink>
        </nav>
      </aside>
      <main className="flex-1 p-6">
        <header className="flex justify-between items-center mb-6">
          <h1 className="text-lg font-semibold">Nền tảng luyện thi THPT</h1>
          <div className="text-sm opacity-70">Khách</div>
        </header>
        <Outlet />
      </main>
    </div>
  );
}
