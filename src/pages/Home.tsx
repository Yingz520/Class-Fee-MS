import { Link } from "react-router-dom";
import { User, Shield } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 flex flex-col items-center justify-center p-4">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-zinc-900 mb-4">班费收支管理系统</h1>
        <p className="text-zinc-500">透明、高效的班级财务管家</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-2xl">
        <Link
          to="/user"
          className="group relative bg-white p-8 rounded-2xl shadow-sm border border-zinc-100 hover:shadow-md transition-all hover:-translate-y-1 overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-blue-500"></div>
          <div className="bg-blue-50 w-12 h-12 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <User className="w-6 h-6 text-blue-600" />
          </div>
          <h2 className="text-2xl font-semibold text-zinc-900 mb-2">我是普通用户</h2>
          <p className="text-zinc-500">
            查看班费余额、收支统计与账目明细，了解每一笔班费去向。
          </p>
        </Link>

        <Link
          to="/admin"
          className="group relative bg-white p-8 rounded-2xl shadow-sm border border-zinc-100 hover:shadow-md transition-all hover:-translate-y-1 overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-emerald-500"></div>
          <div className="bg-emerald-50 w-12 h-12 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <Shield className="w-6 h-6 text-emerald-600" />
          </div>
          <h2 className="text-2xl font-semibold text-zinc-900 mb-2">我是管理员</h2>
          <p className="text-zinc-500">
            班委专属入口，可进行班费账目的记录、编辑与删除。
          </p>
        </Link>
      </div>
    </div>
  );
}
