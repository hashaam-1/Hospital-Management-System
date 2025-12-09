import React, { useState } from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

const Layout = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const userRole = localStorage.getItem('userRole')?.toLowerCase();

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  // Layout settings based on role
  const layoutConfig = {
    admin: {
      mainBg: "bg-gray-50",
      contentBorder: "border-l border-t border-gray-300",
      sidebarBehavior: `${isSidebarOpen ? 'block' : 'hidden'} md:block z-10`,
      sidebarWidth: "w-64",
      mobileOverlay: false
    },
    receptionist: {
      mainBg: "bg-primary-50",
      contentBorder: "",
      sidebarBehavior: `fixed lg:relative z-30 h-full ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 transition-transform duration-300 ease-in-out`,
      sidebarWidth: "w-64",
      mobileOverlay: true
    }
  };

  const config = layoutConfig[userRole] || layoutConfig.admin;

  return (
    <div className={`flex flex-col h-screen ${userRole === 'receptionist' ? 'bg-primary-50' : ''}`}>
      {/* Navbar */}
      <div className="z-20">
        <Navbar toggleSidebar={toggleSidebar} />
      </div>

      {/* Main Content Area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <div className={`${config.sidebarBehavior} ${config.sidebarWidth}`}>
          <Sidebar />
        </div>

        {/* Overlay for mobile */}
        {config.mobileOverlay && isSidebarOpen && (
          <div
            className="fixed inset-0 backdrop-blur-lg bg-white/15 z-20 lg:hidden"
            onClick={toggleSidebar}
          />
        )}

        {/* Main Content */}
        <div className={`flex-1 overflow-y-auto ${config.mainBg} ${config.contentBorder} p-2 md:p-4 xl:p-6`}>
          {children}
        </div>
      </div>
    </div>
  );
};

export default Layout;