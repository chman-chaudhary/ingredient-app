import React from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <div className="bg-[#f4f4f5]">
      <Navbar />
      <Sidebar />
      <div className="min-h-screen ml-48 mt-16 p-4">
        <Outlet />
      </div>
    </div>
  );
};

export default Layout;
