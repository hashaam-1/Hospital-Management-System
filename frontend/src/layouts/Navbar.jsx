import React, { useState } from "react";
import { ChevronDown, LogOut, Menu } from "lucide-react";
import { Link, useNavigate } from 'react-router-dom';
import { motion } from "framer-motion";
// import logo from "../assets/images/logo.png"; // Adjust the path as necessary

const Navbar = ({ toggleSidebar }) => {
  const [openMenu, setOpenMenu] = useState(null);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const navigate = useNavigate();
  const userRole = localStorage.getItem('userRole')?.toLowerCase();

  const handleToggleMenu = (menu) => {
    setOpenMenu(openMenu === menu ? null : menu);
  };

  const handleLogout = () => {
    localStorage.removeItem('jwtLoginToken');
    localStorage.removeItem('userRole');
    navigate('/login');
  };

  // Nav items configuration based on role
  const navConfig = {
    admin: [
      {
        name: "Doctor",
        items: [
          { href: "/doctor/panel", label: "Doctor Panel" },
          { href: "/doctor/add", label: "Add New Doctor" }
        ]
      },
      {
        name: "Patient",
        items: [
          { href: "/adminpaitient", label: "Patient Overview" },
          { href: "/patient/add", label: "Add New Patient" }
        ]
      },
      {
        name: "Lab",
        items: [
          { href: "/lab-tests", label: "Test Management" },
          { href: "/lab-results", label: "Test Results" }
        ]
      }
    ],
    receptionist: [
      {
        name: "Appointments",
        items: [
          { href: "/appointments", label: "View Appointments" },
          { href: "/appointments/new", label: "New Appointment" }
        ]
      },
      {
        name: "Patient",
        items: [
          { href: "/patient/registration", label: "New Registration" },
          { href: "/patient/search", label: "Patient Search" }
        ]
      }
    ]
  };

  const navItems = navConfig[userRole] || [];

  const textVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0 }
  };

  const RopeWaveText = () => {
    const text = "Because Every Patient Deserves a Seamless Experience";
  
    const letterVariants = {
      animate: (i) => ({
        y: [0, -15, 0],
        transition: {
          repeat: Infinity,
          duration: 3,
          rotate: [0, 5, 0],
          ease: [0.4, 0, 0.2, 1],
          delay: i * 0.05,
        }
      })
    };
  
    return (
      <div className="flex justify-center overflow-hidden">
        <motion.div className="flex flex-wrap justify-center" initial="hidden" animate="visible">
          {text.split('').map((char, i) => (
            <motion.span
              key={i}
              custom={i}
              variants={letterVariants}
              animate="animate"
              className="text-white lg:tracking-widest lg:font-bold text-xl inline-block"
              style={{ transformOrigin: 'bottom center' }}
            >
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          ))}
        </motion.div>
      </div>
    );
  };

  return (
    <div className={`bg-gradient-to-r from-primary-400 via-sky-300 to-primary-500 shadow-md ${userRole === 'receptionist' ? 'rounded-none' : 'rounded-lg'}`}>
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        {/* Mobile menu button and logo */}
        <div className="flex items-center">
          <button
            className="lg:hidden mr-3 text-white focus:outline-none"
            onClick={toggleSidebar}
            aria-label="Toggle menu"
          >
            <Menu className="w-6 h-6" />
          </button>

          <Link to={userRole === 'admin' ? '/admindashboard' : '/receptiondashboard'} className="group">
            <img
              className="w-8 h-auto transition-transform group-hover:scale-105"
              src={logo}
              alt="Hospital Logo"
            />
          </Link>
        </div>

        {/* Nav Items - Desktop */}
        <nav className="hidden md:flex space-x-6">
          {navItems.map((item, index) => (
            <div key={index} className="relative">
              <button
                onClick={() => handleToggleMenu(item.name.toLowerCase())}
                className="flex items-center text-white hover:text-gray-200 font-medium transition duration-300 ease-in-out"
              >
                {item.name}
                <ChevronDown className="w-4 h-4 ml-1" />
              </button>
              {openMenu === item.name.toLowerCase() && (
                <div className="absolute mt-2 bg-white border rounded-xl shadow-xl w-48 z-50">
                  {item.items.map((subItem, subIndex) => (
                    <Link
                      key={subIndex}
                      to={subItem.href}
                      className="block px-4 py-2 text-gray-600 hover:bg-gray-100 transition duration-200 ease-in-out"
                      style={{
                        borderRadius: subIndex === 0 ? '0.75rem 0.75rem 0 0' : 
                                      subIndex === item.items.length - 1 ? '0 0 0.75rem 0.75rem' : '0'
                      }}
                    >
                      {subItem.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Animated heading for receptionist */}
        {userRole === 'receptionist' && (
          <div className="hidden md:block flex-1 mx-4">
            <RopeWaveText />
          </div>
        )}

        {/* Logout Button */}
        <div>
          <button
            className="flex items-center bg-red-600 hover:bg-red-700 px-3 sm:px-4 py-2 rounded-lg text-white font-medium transition-colors shadow hover:shadow-md"
            onClick={() => setShowLogoutModal(true)}
          >
            <LogOut className="w-4 h-4 mr-1 sm:mr-2" />
            <span className="hidden md:inline">Logout</span>
          </button>
        </div>

        {/* Logout Confirmation Modal */}
        {showLogoutModal && (
          <div className="fixed inset-0 backdrop-blur-lg bg-white/20 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-xl max-w-sm w-full mx-4">
              <h3 className="text-lg font-medium mb-4">Confirm Logout</h3>
              <p className="mb-6">Are you sure you want to logout?</p>
              <div className="flex justify-end space-x-3">
                <button
                  className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                  onClick={() => setShowLogoutModal(false)}
                >
                  Cancel
                </button>
                <button
                  className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;