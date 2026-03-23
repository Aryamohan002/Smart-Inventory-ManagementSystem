import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import UserRole from "./UserRole";

const Supplier = () => {
  const role = UserRole();
  const canEdit = role === "Admin" || role === "Staff"; 
  const canDelete=role==="Admin";
  const showAction=canEdit||canDelete;// check permission

  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  // Fetch Suppliers
  const fetchSuppliers = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get("https://localhost:7082/api/Supplier", {
        headers: { Authorization: `Bearer ${token}` },
      });

      setSuppliers(res.data);
      setError("");
    } catch (err) {
      setError("Failed to fetch suppliers");
      setSuppliers([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSuppliers();
  }, []);

  // Delete Supplier
  const deleteSupplier = async (id) => {
    const token = localStorage.getItem("token");

    if (window.confirm("Are you sure you want to delete this supplier?")) {
      try {
        await axios.delete(`https://localhost:7082/api/Supplier/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setSuppliers(suppliers.filter((s) => s.supplierId !== id));
      } catch (err) {
        alert("Delete failed");
      }
    }
  };

  if (loading) return <p className="p-6">Loading data...</p>;

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Suppliers List</h2>

      {error && (
        <div className="bg-red-100 text-red-700 px-4 py-2 rounded mb-4">
          {error}
        </div>
      )}

      {/* Buttons */}
      

      <div className="flex justify-between mb-4">
        {canEdit && (
          <button
            onClick={() => navigate("/addsuppliers")}
            className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800"
          >
            Add Supplier
          </button>
        )}
        <button
          onClick={() => navigate("/dashboard")}
          className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
        >
          Back
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-300 bg-white shadow-md rounded-lg">
          <thead className="bg-gray-800 text-white">
            <tr>
              <th className="border px-6 py-3">No</th>
              <th className="border px-6 py-3">Supplier Name</th>
              <th className="border px-6 py-3">Email</th>
              <th className="border px-6 py-3">Phone</th>
              {(showAction&&(
              canEdit && <th className="border px-6 py-3">Action</th>))}
            </tr>
          </thead>

          <tbody>
            {suppliers.map((item, idx) => (
              <tr key={item.supplierId} className="hover:bg-gray-50">
                <td className="border px-6 py-3 text-center">{idx + 1}</td>
                <td className="border px-6 py-3 text-center">{item.supplierName}</td>
                <td className="border px-6 py-3 text-center">{item.email}</td>
                <td className="border px-6 py-3 text-center">{item.phone}</td>

                {canEdit && (
                  <td className="border px-6 py-3 text-center space-x-2">
                    <button
                      onClick={() =>
                        navigate(`/editsupplier/${item.supplierId}`)
                      }
                      className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                    >
                      Edit
                    </button>
                    {(canDelete&&(
                    <button
                      onClick={() => deleteSupplier(item.supplierId)}
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                    >
                      Delete
                    </button>))}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Supplier;