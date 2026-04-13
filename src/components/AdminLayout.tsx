import { Outlet, Link, useLocation } from "react-router-dom";
import { LayoutDashboard, FileText, LogOut } from "lucide-react";
import clsx from "clsx";

export default function AdminLayout() {
  const location = useLocation();

  const navItems = [
    { name: "控制台", path: "/admin", icon: LayoutDashboard },
    { name: "账目管理", path: "/admin/records", icon: FileText },
  ];

  return (
    <div className="min-h-screen bg-zinc-50 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden sm:flex flex-col w-64 bg-zinc-900 border-r border-zinc-800">
        <div className="h-16 flex items-center px-6">
          <span className="text-xl font-bold text-white">班费系统</span>
          <span className="ml-2 text-xs text-zinc-300 bg-zinc-800 px-2 py-1 rounded">管理端</span>
        </div>
        <nav className="flex-1 px-4 py-4 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={clsx(
                  "flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                  isActive
                    ? "bg-zinc-800 text-white"
                    : "text-zinc-400 hover:bg-zinc-800 hover:text-white"
                )}
              >
                <Icon className="w-5 h-5 mr-3" />
                {item.name}
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t border-zinc-800">
          <Link
            to="/"
            className="flex items-center px-3 py-2 rounded-lg text-sm font-medium text-zinc-400 hover:bg-zinc-800 hover:text-white transition-colors"
          >
            <LogOut className="w-5 h-5 mr-3" />
            退出系统
          </Link>
        </div>
      </aside>

      {/* Mobile Topbar & Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sm:hidden bg-zinc-900 h-16 flex items-center justify-between px-4 sticky top-0 z-20">
          <div className="flex items-center">
            <span className="text-lg font-bold text-white">班费管理</span>
          </div>
          <Link to="/" className="text-zinc-400 hover:text-white">
            <LogOut className="w-5 h-5" />
          </Link>
        </header>

        {/* Mobile navigation */}
        <div className="sm:hidden bg-zinc-800 flex overflow-x-auto sticky top-16 z-10">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={clsx(
                  "flex-1 flex items-center justify-center px-4 py-3 text-sm font-medium whitespace-nowrap",
                  isActive
                    ? "text-white border-b-2 border-emerald-500"
                    : "text-zinc-400 hover:text-white"
                )}
              >
                <Icon className="w-4 h-4 mr-2" />
                {item.name}
              </Link>
            );
          })}
        </div>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          <div className="max-w-6xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
