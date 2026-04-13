import Taro from "@tarojs/taro";
import { View, Text } from "@tarojs/components";
import { LayoutDashboard, FileText, LogOut } from "lucide-react";
import clsx from "clsx";
import { PropsWithChildren } from "react";

export default function AdminLayout({ children }: PropsWithChildren) {
  const currentPath = Taro.getCurrentInstance().router?.path || "/pages/admin/AdminHome";

  const navItems = [
    { name: "控制台", path: "/pages/admin/AdminHome", icon: LayoutDashboard },
    { name: "账目管理", path: "/pages/admin/AdminRecords", icon: FileText },
  ];

  return (
    <View className="min-h-screen bg-zinc-50 flex">
      {/* Desktop Sidebar */}
      <View className="hidden sm:flex flex-col w-64 bg-zinc-900 border-r border-zinc-800">
        <View className="h-16 flex items-center px-6">
          <Text className="text-xl font-bold text-white">班费系统</Text>
          <Text className="ml-2 text-xs text-zinc-300 bg-zinc-800 px-2 py-1 rounded">管理端</Text>
        </View>
        <View className="flex-1 px-4 py-4 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPath === item.path;
            return (
              <View
                key={item.path}
                onClick={() => Taro.navigateTo({ url: item.path })}
                className={clsx(
                  "flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer",
                  isActive
                    ? "bg-zinc-800 text-white"
                    : "text-zinc-400 hover:bg-zinc-800 hover:text-white"
                )}
              >
                <Icon className="w-5 h-5 mr-3" />
                {item.name}
              </View>
            );
          })}
        </View>
        <View className="p-4 border-t border-zinc-800">
          <View
            onClick={() => Taro.navigateTo({ url: "/pages/Home" })}
            className="flex items-center px-3 py-2 rounded-lg text-sm font-medium text-zinc-400 hover:bg-zinc-800 hover:text-white transition-colors cursor-pointer"
          >
            <LogOut className="w-5 h-5 mr-3" />
            退出系统
          </View>
        </View>
      </View>

      {/* Mobile Topbar & Content */}
      <View className="flex-1 flex flex-col min-w-0">
        <View className="sm:hidden bg-zinc-900 h-16 flex items-center justify-between px-4 sticky top-0 z-20">
          <View className="flex items-center">
            <Text className="text-lg font-bold text-white">班费管理</Text>
          </View>
          <View onClick={() => Taro.navigateTo({ url: "/pages/Home" })} className="text-zinc-400 hover:text-white cursor-pointer">
            <LogOut className="w-5 h-5" />
          </View>
        </View>

        {/* Mobile navigation */}
        <View className="sm:hidden bg-zinc-800 flex overflow-x-auto sticky top-16 z-10">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPath === item.path;
            return (
              <View
                key={item.path}
                onClick={() => Taro.navigateTo({ url: item.path })}
                className={clsx(
                  "flex-1 flex items-center justify-center px-4 py-3 text-sm font-medium whitespace-nowrap cursor-pointer",
                  isActive
                    ? "text-white border-b-2 border-emerald-500"
                    : "text-zinc-400 hover:text-white"
                )}
              >
                <Icon className="w-4 h-4 mr-2" />
                {item.name}
              </View>
            );
          })}
        </View>

        <View className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          <View className="max-w-6xl mx-auto">
            {children}
          </View>
        </View>
      </View>
    </View>
  );
}
