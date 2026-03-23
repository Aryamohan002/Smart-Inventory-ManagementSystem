import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const InventoryValue = () => {
  const [totalValue, setTotalValue] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchInventoryValue = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await axios.get(
          "https://localhost:7082/api/Product/totalvalue",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setTotalValue(response.data.totalInventoryValue);
      } catch (err) {
        setError("Failed to fetch inventory value");
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    fetchInventoryValue();
  }, []);

  return (
    <div className="flex justify-center items-center mt-20">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-[400px] text-center border">

        <h2 className="text-2xl font-bold mb-6">
          💰 Total Inventory Value
        </h2>

        {/* Loading */}
        {loading && (
          <div className="flex justify-center">
            <div className="w-8 h-8 border-4 border-gray-300 border-t-black rounded-full animate-spin"></div>
          </div>
        )}

        {/* Error */}
        {error && (
          <p className="text-red-600 font-semibold">{error}</p>
        )}

        {/* Value */}
        {!loading && !error && (
          <h2 className="text-3xl font-bold text-green-600">
            ${Number(totalValue).toLocaleString()}
          </h2>
        )}

        {/* Back Button */}
        <button
          onClick={() => navigate("/dashboard")}
          className="mt-6 bg-black text-white px-5 py-2 rounded hover:bg-gray-700"
        >
          Back to Dashboard
        </button>

      </div>
    </div>
  );
};

export default InventoryValue;