import { Outlet } from "react-router-dom";
import Sidebar from "../components/layout/Sidebar";
import BottomNav from "../components/layout/BottomNav";
import { Toaster } from "react-hot-toast";
import Chat from "../components/Chat";

const Layout = () => {
  return (
    <div className="layout-container">
      <Sidebar />
      <div className="flex-1 lg:overflow-y-scroll">
        <Toaster />
        <Outlet />
      </div>
      <BottomNav />
      <Chat />
    </div>
  );
};

export default Layout;
