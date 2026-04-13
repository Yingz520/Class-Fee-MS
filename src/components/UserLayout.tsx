import { Outlet, Link, useLocation } from "react-router-dom";
import { LayoutDashboard, List, LogOut } from "lucide-react";
import clsx from "clsx";

export default function UserLayout() {
  const location = useLocation();

  const navItems = [
    { name: "数据概览", path: "/user", icon: LayoutDashboard },
    { name: "收支明细", path: "/user/records", icon: List },
  ];

  return (
    <div className="min-h-screen bg-zinc-50">
      <nav className="bg-white border-b border-zinc-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex">
              <div className="flex-shrink-0 flex items-center">
                <span className="text-xl font-bold text-blue-600">班费系统</span>
                <span className="ml-2 text-sm text-zinc-500 bg-zinc-100 px-2 py-1 rounded">用户端</span>
              </div>
              <div className="hidden sm:ml-8 sm:flex sm:space-x-8">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = location.pathname === item.path;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={clsx(
                        "inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium",
                        isActive
                          ? "border-blue-500 text-zinc-900"
                          : "border-transparent text-zinc-500 hover:border-zinc-300 hover:text-zinc-700"
                      )}
                    >
                      <Icon className="w-4 h-4 mr-2" />
                      {item.name}
                    </Link>
                  );
                })}
              </div>
            </div>
            <div className="flex items-center">
              <Link
                to="/"
                className="text-zinc-500 hover:text-zinc-700 flex items-center text-sm font-medium"
              >
                <LogOut className="w-4 h-4 mr-1" />
                退出
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile navigation */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-zinc-200 z-10">
        <div className="flex justify-around">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={clsx(
                  "flex flex-col items-center py-2 px-4 flex-1 text-xs",
                  isActive ? "text-blue-600" : "text-zinc-500"
                )}
              >
                <Icon className="w-5 h-5 mb-1" />
                {item.name}
              </Link>
            );
          })}
        </div>
      </div>

      <main className="max-w-5xl mx-auto py-6 px-4 sm:px-6 lg:px-8 pb-20 sm:pb-6">
        <Outlet />
      </main>
    </div>
  );
}
