import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const AddSupplier = () => {

  const [supplierName, setSupplierName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const navigate = useNavigate();

  const handleAddSupplier = async (e) => {

    e.preventDefault();

    try {

      const token = localStorage.getItem("token");

      const response = await axios.post(
        "https://localhost:7082/api/Supplier",
        {
          supplierName,
          email,
          phone
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setSuccessMsg(`Supplier "${supplierName}" added successfully!`);

      setSupplierName("");
      setEmail("");
      setPhone("");

      console.log(response.data);

    } catch (error) {

      console.error(error);
      alert("Error adding supplier");

    }
  };

  return (

    <div className="flex justify-center items-center min-h-screen bg-gray-100">

      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">

        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Add Supplier
        </h2>

        {successMsg && (
          <div className="bg-green-100 text-green-700 p-3 rounded mb-4 text-center">
            {successMsg}
          </div>
        )}

        <form onSubmit={handleAddSupplier}>

          <div className="mb-4">

            <label className="block text-gray-700 mb-1">
              Supplier Name
            </label>

            <input
              type="text"
              value={supplierName}
              onChange={(e) => setSupplierName(e.target.value)}
              placeholder="Enter supplier name"
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />

          </div>

          <div className="mb-4">

            <label className="block text-gray-700 mb-1">
              Supplier Email
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter supplier email"
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />

          </div>

          <div className="mb-6">

            <label className="block text-gray-700 mb-1">
              Phone Number
            </label>

            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter phone number"
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />

          </div>

          <div className="flex justify-between">

            <button
              type="submit"
              className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
            >
              Add Supplier
            </button>

            <button
              type="button"
              onClick={() => navigate("/suppliers")}
              className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition"
            >
              Back
            </button>

          </div>

        </form>

      </div>

    </div>
  );
};

export default AddSupplier;