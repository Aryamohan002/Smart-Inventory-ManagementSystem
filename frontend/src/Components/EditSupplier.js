import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

const EditSupplier = () => {

  const { id } = useParams();
  const navigate = useNavigate();

  const [supplier, setSupplier] = useState({
    supplierName: "",
    email: "",
    phone: ""
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Fetch supplier details
  useEffect(() => {

    const fetchSupplier = async () => {
      try {

        const token = localStorage.getItem("token");

        const res = await axios.get(
          `https://localhost:7082/api/Supplier/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        setSupplier(res.data);

      } catch (err) {
        setError("Failed to fetch supplier");
      }
    };

    fetchSupplier();

  }, [id]);

  // Handle input change
  const handleChange = (e) => {
    setSupplier({
      ...supplier,
      [e.target.name]: e.target.value
    });
  };

  // Submit update
  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const token = localStorage.getItem("token");

      await axios.put(
        `https://localhost:7082/api/Supplier/${id}`,
        supplier,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setSuccess("Supplier updated successfully!");

      setTimeout(() => {
        navigate("/suppliers");
      }, 1000);

    } catch (err) {
      setError("Failed to update supplier");
    }
  };

  return (

    <div className="max-w-md mx-auto mt-10 bg-white shadow-lg rounded-lg p-6">

      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        Edit Supplier
      </h2>

      {error && (
        <div className="bg-red-100 text-red-700 px-4 py-2 rounded mb-4">
          {error}
        </div>
      )}

      {success && (
        <div className="bg-green-100 text-green-700 px-4 py-2 rounded mb-4">
          {success}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">

        {/* Supplier Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Supplier Name
          </label>

          <input
            type="text"
            name="supplierName"
            value={supplier.supplierName}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Email
          </label>

          <input
            type="email"
            name="email"
            value={supplier.email}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        {/* Phone */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Phone
          </label>

          <input
            type="text"
            name="phone"
            value={supplier.phone}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Buttons */}
        <div className="flex gap-3 pt-3">

          <button
            type="submit"
            className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800"
          >
            Update Supplier
          </button>

          <button
            type="button"
            onClick={() => navigate("/suppliers")}
            className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
          >
            Cancel
          </button>

        </div>

      </form>

    </div>
  );
};

export default EditSupplier;