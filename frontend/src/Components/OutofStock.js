import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Outofstock = () => {

  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {

    const fetchOutofStock = async () => {
      try {

        const token = localStorage.getItem("token");

        const response = await axios.get(
          "https://localhost:7082/api/Product/outofstock",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        setProducts(response.data);

      } catch (err) {

        if (err.response) {
          setError(err.response.data || "Failed to fetch products");
        } else {
          setError("Server not responding");
        }

      }
    };

    fetchOutofStock();

  }, []);

  return (

    <div className="p-8">

      <h2 className="text-2xl font-bold mb-6 text-red-600">
        ❌ Out Of Stock Products
      </h2>

      {/* Error Message */}
      {error && (
        <div className="bg-red-100 text-red-700 p-3 rounded mb-4">
          {error}
        </div>
      )}

      {/* All In Stock Message */}
      {!error && products.length === 0 && (
        <div className="bg-green-100 text-green-700 p-3 rounded mb-4">
          All products are currently in stock ✅
        </div>
      )}

      {/* Table */}
      {!error && products.length > 0 && (

        <div className="overflow-x-auto">

          <table className="min-w-full border border-gray-300 bg-white shadow-md rounded-lg">

            <thead className="bg-gray-200">
              <tr>
                <th className="border px-6 py-3">Product</th>
                <th className="border px-6 py-3">Supplier</th>
                <th className="border px-6 py-3">Quantity</th>
                <th className="border px-6 py-3">Price</th>
              </tr>
            </thead>

            <tbody>

              {products.map((p) => (

                <tr key={p.id} className="hover:bg-gray-50">

                  <td className="border px-6 py-3">
                    {p.productName}
                  </td>

                  <td className="border px-6 py-3">
                    {p.supplierName}
                  </td>

                  <td className="border px-6 py-3 text-red-600 font-bold">
                    {p.quantity}
                  </td>

                  <td className="border px-6 py-3">
                    ₹{p.price}
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      )}

      {/* Back Button */}
      <div className="mt-6">

        <button
          onClick={() => navigate("/dashboard")}
          className="bg-gray-700 text-white px-4 py-2 rounded hover:bg-gray-800"
        >
          Back
        </button>

      </div>

    </div>

  );
};

export default Outofstock;