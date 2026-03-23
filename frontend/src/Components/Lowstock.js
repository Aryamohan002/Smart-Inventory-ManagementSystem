import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const LowStock = () => {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchLowStock = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await axios.get(
          "https://localhost:7082/api/Product/lowstock",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setProducts(response.data);

      } catch (err) {
        setError("Failed to fetch low stock products");
        console.log(err);
      }
    };

    fetchLowStock();
  }, []);

  return (
    <div className="p-8">
      
      <h2 className="text-2xl font-bold mb-4 text-yellow-600">
        ⚠ Low Stock Products
      </h2>

      {/* Error */}
      {error && (
        <div className="bg-red-100 text-red-700 p-3 rounded mb-4">
          {error}
        </div>
      )}

      {/* No Low Stock */}
      {!error && products.length === 0 && (
        <div className="bg-green-100 text-green-700 p-3 rounded mb-4">
          All products are sufficiently stocked 🎉
        </div>
      )}

      {/* Table */}
      {!error && products.length > 0 && (
        <div className="overflow-x-auto">
          <table className="w-full border border-gray-300 shadow-md">
            <thead className="bg-gray-800 text-white">
              <tr>
                <th className="p-3 border">Product</th>
                <th className="p-3 border">Supplier</th>
                <th className="p-3 border">Quantity</th>
                <th className="p-3 border">Price</th>
              </tr>
            </thead>

            <tbody>
              {products.map((p) => (
                <tr key={p.id} className="text-center hover:bg-gray-100">
                  <td className="p-3 border">{p.productName}</td>
                  <td className="p-3 border">{p.supplierName}</td>
                  <td className="p-3 border text-red-600 font-bold">
                    {p.quantity}
                  </td>
                  <td className="p-3 border">{p.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Back Button */}
      <div className="mt-4">
        <button
          onClick={() => navigate("/dashboard")}
          className="bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-600"
        >
          Back
        </button>
      </div>

    </div>
  );
};

export default LowStock;