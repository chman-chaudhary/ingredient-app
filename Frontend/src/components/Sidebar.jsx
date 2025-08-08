import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Home,
  User,
  Calendar,
  Stethoscope,
  Activity,
  FileText,
  ChevronRight,
  ChevronDown,
  Package,
  Gift,
  Wallet,
  Undo2,
} from "lucide-react";

const Sidebar = () => {
  const [openIngredients, setOpenIngredients] = useState(false);
  const location = useLocation();

  const menuItems = [
    { name: "Dashboard", path: "/dashboard", icon: <Home size={16} /> },
    { name: "Doctor", path: "/doctor", icon: <Stethoscope size={16} /> },
    { name: "Patients", path: "/patients", icon: <User size={16} /> },
    { name: "Appointment", path: "/appointment", icon: <Calendar size={16} /> },
    { name: "Specialties", path: "/specialties", icon: <Activity size={16} /> },
    {
      name: "Ingredients",
      icon: <Package size={16} />,
      subItems: [
        { name: "Ingredients List", path: "/ingredients" },
        { name: "Add Ingredient", path: "/ingredients/add" },
      ],
    },
    { name: "Coupons", path: "/coupons", icon: <Gift size={16} /> },
    { name: "Referral", path: "/referral", icon: <FileText size={16} /> },
    { name: "Wallet", path: "/wallet", icon: <Wallet size={16} /> },
    { name: "Refund", path: "/refund", icon: <Undo2 size={16} /> },
  ];

  return (
    <div className="fixed bottom-0 left-0 h-[87vh] w-[220px] bg-white shadow-lg rounded-md overflow-y-auto">
      <nav className="flex flex-col p-4 gap-1">
        {menuItems.map((item, idx) =>
          item.subItems ? (
            <div key={idx}>
              <button
                onClick={() => setOpenIngredients(!openIngredients)}
                className="w-full flex justify-between items-center px-2 py-2 rounded-md hover:bg-gray-100 text-left"
              >
                <span className="flex items-center gap-2 text-sm font-medium text-gray-700">
                  {item.icon}
                  {item.name}
                </span>
                {openIngredients ? (
                  <ChevronDown className="h-4 w-4 text-gray-500" />
                ) : (
                  <ChevronRight className="h-4 w-4 text-gray-500" />
                )}
              </button>

              {openIngredients && (
                <div className="ml-6 flex flex-col gap-1">
                  {item.subItems.map((sub, subIdx) => (
                    <Link
                      key={subIdx}
                      to={sub.path}
                      className={`text-sm px-2 py-1 rounded-md hover:bg-gray-100 ${
                        location.pathname === sub.path
                          ? "bg-gray-100 font-semibold text-green-700"
                          : "text-gray-600"
                      }`}
                    >
                      {sub.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <Link
              key={idx}
              to={item.path}
              className={`flex items-center gap-2 text-sm px-2 py-2 rounded-md hover:bg-gray-100 ${
                location.pathname === item.path
                  ? "bg-gray-100 font-semibold text-green-700"
                  : "text-gray-700"
              }`}
            >
              {item.icon}
              {item.name}
            </Link>
          )
        )}
      </nav>
    </div>
  );
};

export default Sidebar;
