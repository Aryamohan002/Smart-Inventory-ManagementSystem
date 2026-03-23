import React from "react";
import { Link } from "react-router-dom";
import UserRole from "./UserRole";
import { FaBox, FaUsers, FaTruck, FaExclamationTriangle, FaTimesCircle, FaChartBar } from "react-icons/fa";

function Dashboard() {
  const role = UserRole();

  const cardStyle =
    "bg-white border border-gray-200 text-gray-800 p-8 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-1 transition duration-300 text-center";

  const iconStyle = "text-3xl mb-4 mx-auto text-blue-600";

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      {/* HEADER */}
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-gray-800">
          Dashboard
        </h1>
        <p className="text-gray-500">
          Smart Inventory Management System
        </p>
      </div>

      {/* CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">

        <Link to="/products">
          <div className={cardStyle}>
            <FaBox className={iconStyle} />
            <h2 className="text-lg font-semibold">Products</h2>
          </div>
        </Link>

        {role === "Admin" && (
          <Link to="/users">
            <div className={cardStyle}>
              <FaUsers className={iconStyle} />
              <h2 className="text-lg font-semibold">Users</h2>
            </div>
          </Link>
        )}

        {(role === "Admin" || role === "Staff" || role === "User") && (
          <Link to="/suppliers">
            <div className={cardStyle}>
              <FaTruck className={iconStyle} />
              <h2 className="text-lg font-semibold">Suppliers</h2>
            </div>
          </Link>
        )}

        {(role === "Admin" || role === "Staff") && (
          <Link to="/lowstock">
            <div className={cardStyle}>
              <FaExclamationTriangle className="text-3xl mb-4 mx-auto text-yellow-500" />
              <h2 className="text-lg font-semibold">Low Stock</h2>
            </div>
          </Link>
        )}

        {(role === "Admin" || role === "Staff") && (
          <Link to="/outofstock">
            <div className={cardStyle}>
              <FaTimesCircle className="text-3xl mb-4 mx-auto text-red-500" />
              <h2 className="text-lg font-semibold">Out Of Stock</h2>
            </div>
          </Link>
        )}

        <Link to="/inventory">
          <div className={cardStyle}>
            <FaChartBar className="text-3xl mb-4 mx-auto text-green-600" />
            <h2 className="text-lg font-semibold">Inventory Value</h2>
          </div>
        </Link>

      </div>
    </div>
  );
}

export default Dashboard;