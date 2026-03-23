import React from "react";
import { useNavigate } from "react-router-dom";

function Navbar() {
    const navigate=useNavigate();
  return (
    <div className="bg-slate-900 text-white p-4 flex justify-between">
      <h1 className="text-xl font-bold">SmartInventory</h1>

      <button className="bg-red-500 px-4 py-2 rounded hover:bg-red-600" onClick={()=>navigate('/')}>
        Logout
      </button>
    </div>
  );
}

export default Navbar;