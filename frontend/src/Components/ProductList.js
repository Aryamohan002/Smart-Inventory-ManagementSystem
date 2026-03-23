import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import UserRole from "./UserRole";

const ProductList = () => {
  const role = UserRole();

  const canEdit = role === "Admin" || role === "Staff";
  const canDelete = role === "Admin";
  const showAction = canEdit || canDelete;

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();


  const fetchProducts = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get(
        "https://localhost:7082/api/Product",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setProducts(response.data);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };
  const handleSearch = async (value) => {
    setSearch(value);

    if (!value.trim()) {
      fetchProducts(); 
      return;
    }

    try {
      const token = localStorage.getItem("token");

      const response = await axios.get(
        `https://localhost:7082/api/Product/search?query=${value}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setProducts(response.data);
    } catch (error) {
      console.error("Search error:", error);
    }
  };

  
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem("token");

      await axios.delete(
        `https://localhost:7082/api/Product/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      
      setProducts(products.filter((p) => p.id !== id));

      
      alert("Product deleted successfully!");
    } catch (error) {
      console.error("Delete error:", error);
      alert("Failed to delete product");
    }
  };

  
  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        Product List
      </h2>

      <div className="overflow-x-auto">

        
        <div className="flex justify-between items-center mb-4">

          
          <input
            type="text"
            placeholder="Search product..."
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            className="border px-3 py-2 rounded w-64 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          
          <div className="flex gap-2">
            {(role === "Admin" || role === "Staff") && (
              <button
                onClick={() => navigate("/addproduct")}
                className="bg-black text-white px-3 py-1 rounded hover:bg-red-600"
              >
                Add New Product
              </button>
            )}

            <button
              onClick={() => navigate("/dashboard")}
              className="bg-black text-white px-4 py-2 rounded hover:bg-gray-600"
            >
              Back
            </button>
          </div>

        </div>

        
        <table className="min-w-full border border-gray-300 bg-white shadow-md rounded-lg">
         <thead className="bg-gray-800 text-white">
            <tr>
              <th className="border px-6 py-3">Product Name</th>
              <th className="border px-6 py-3">Supplier Name</th>
              <th className="border px-6 py-3">Quantity</th>
              {showAction && (
                <th className="border px-6 py-3">Action</th>
              )}
            </tr>
          </thead>

          <tbody>
            {products.length > 0 ? (
              products.map((obj) => (
                <tr key={obj.id} className="hover:bg-gray-50">
                  <td className="border px-6 py-3">
                    {obj.productName}
                  </td>
                  <td className="border px-6 py-3">
                    {obj.supplierName}
                  </td>
                  <td className="border px-6 py-3">
                    {obj.quantity}
                  </td>

                  {showAction && (
                    <td className="border px-6 py-3 space-x-2">

                      {canEdit && (
                        <button
                          onClick={() =>
                            navigate(`/editproduct/${obj.id}`)
                          }
                          className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                        >
                          Edit
                        </button>
                      )}

                      {canDelete && (
                        <button
                          onClick={() => handleDelete(obj.id)}
                          className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                        >
                          Delete
                        </button>
                      )}

                    </td>
                  )}
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="4"
                  className="text-center py-4 text-gray-500"
                >
                  No products found
                </td>
              </tr>
            )}
          </tbody>
        </table>

      </div>
    </div>
  );
}

export default ProductList;
