import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "@/pages/Home";
import UserLayout from "@/components/UserLayout";
import UserHome from "@/pages/user/UserHome";
import UserRecords from "@/pages/user/UserRecords";
import AdminLayout from "@/components/AdminLayout";
import AdminHome from "@/pages/admin/AdminHome";
import AdminRecords from "@/pages/admin/AdminRecords";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        
        {/* 用户端路由 */}
        <Route path="/user" element={<UserLayout />}>
          <Route index element={<UserHome />} />
          <Route path="records" element={<UserRecords />} />
        </Route>
        
        {/* 管理端路由 */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminHome />} />
          <Route path="records" element={<AdminRecords />} />
        </Route>
      </Routes>
    </Router>
  );
}
