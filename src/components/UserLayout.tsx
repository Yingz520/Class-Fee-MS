import Taro from "@tarojs/taro";
import { View, Text } from "@tarojs/components";
import { LayoutDashboard, List, LogOut } from "lucide-react";
import clsx from "clsx";
import { PropsWithChildren } from "react";

export default function UserLayout({ children }: PropsWithChildren) {
  const currentPath = Taro.getCurrentInstance().router?.path || "/pages/user/UserHome";

  const navItems = [
    { name: "数据概览", path: "/pages/user/UserHome", icon: LayoutDashboard },
    { name: "收支明细", path: "/pages/user/UserRecords", icon: List },
  ];

  return (
    <View className="min-h-screen bg-zinc-50">
      <View className="bg-white border-b border-zinc-200 sticky top-0 z-10">
        <View className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <View className="flex justify-between h-16">
            <View className="flex">
              <View className="flex-shrink-0 flex items-center">
                <Text className="text-xl font-bold text-blue-600">班费系统</Text>
                <Text className="ml-2 text-sm text-zinc-500 bg-zinc-100 px-2 py-1 rounded">用户端</Text>
              </View>
              <View className="hidden sm:ml-8 sm:flex sm:space-x-8">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = currentPath === item.path;
                  return (
                    <View
                      key={item.path}
                      onClick={() => Taro.navigateTo({ url: item.path })}
                      className={clsx(
                        "inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium cursor-pointer",
                        isActive
                          ? "border-blue-500 text-zinc-900"
                          : "border-transparent text-zinc-500 hover:border-zinc-300 hover:text-zinc-700"
                      )}
                    >
                      <Icon className="w-4 h-4 mr-2" />
                      {item.name}
                    </View>
                  );
                })}
              </View>
            </View>
            <View className="flex items-center">
              <View
                onClick={() => Taro.navigateTo({ url: "/pages/Home" })}
                className="text-zinc-500 hover:text-zinc-700 flex items-center text-sm font-medium cursor-pointer"
              >
                <LogOut className="w-4 h-4 mr-1" />
                退出
              </View>
            </View>
          </View>
        </View>
      </View>

      {/* Mobile navigation */}
      <View className="sm:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-zinc-200 z-10">
        <View className="flex justify-around">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPath === item.path;
            return (
              <View
                key={item.path}
                onClick={() => Taro.navigateTo({ url: item.path })}
                className={clsx(
                  "flex flex-col items-center py-2 px-4 flex-1 text-xs cursor-pointer",
                  isActive ? "text-blue-600" : "text-zinc-500"
                )}
              >
                <Icon className="w-5 h-5 mb-1" />
                {item.name}
              </View>
            );
          })}
        </View>
      </View>

      <View className="max-w-5xl mx-auto py-6 px-4 sm:px-6 lg:px-8 pb-20 sm:pb-6">
        {children}
      </View>
    </View>
  );
}
