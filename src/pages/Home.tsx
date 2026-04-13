import Taro from "@tarojs/taro";
import { View, Text } from "@tarojs/components";
import { User, Shield } from "lucide-react";

export default function Home() {
  return (
    <View className="min-h-screen bg-zinc-50 flex flex-col items-center justify-center p-4">
      <View className="text-center mb-10">
        <View className="text-4xl font-bold text-zinc-900 mb-4">班费收支管理系统</View>
        <View className="text-zinc-500">透明、高效的班级财务管家</View>
      </View>

      <View className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-2xl">
        <View
          onClick={() => Taro.navigateTo({ url: "/pages/user/UserHome" })}
          className="group relative bg-white p-8 rounded-2xl shadow-sm border border-zinc-100 hover:shadow-md transition-all hover:-translate-y-1 overflow-hidden cursor-pointer"
        >
          <View className="absolute top-0 left-0 w-full h-1 bg-blue-500"></View>
          <View className="bg-blue-50 w-12 h-12 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <User className="w-6 h-6 text-blue-600" />
          </View>
          <View className="text-2xl font-semibold text-zinc-900 mb-2">我是普通用户</View>
          <View className="text-zinc-500">
            查看班费余额、收支统计与账目明细，了解每一笔班费去向。
          </View>
        </View>

        <View
          onClick={() => Taro.navigateTo({ url: "/pages/admin/AdminHome" })}
          className="group relative bg-white p-8 rounded-2xl shadow-sm border border-zinc-100 hover:shadow-md transition-all hover:-translate-y-1 overflow-hidden cursor-pointer"
        >
          <View className="absolute top-0 left-0 w-full h-1 bg-emerald-500"></View>
          <View className="bg-emerald-50 w-12 h-12 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <Shield className="w-6 h-6 text-emerald-600" />
          </View>
          <View className="text-2xl font-semibold text-zinc-900 mb-2">我是管理员</View>
          <View className="text-zinc-500">
            班委专属入口，可进行班费账目的记录、编辑与删除。
          </View>
        </View>
      </View>
    </View>
  );
}
