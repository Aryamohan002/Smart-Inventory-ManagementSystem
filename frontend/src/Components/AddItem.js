import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const AddItem = () => {

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [productName, setProductName] = useState("");
  const [supplierId, setSupplierId] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [suppliers, setSuppliers] = useState([]);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  // Load suppliers
  useEffect(() => {

    const fetchSuppliers = async () => {

      try {

        const response = await axios.get(
          "https://localhost:7082/api/Supplier",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        setSuppliers(response.data);

      } catch (error) {

        setErrorMsg("Failed to load suppliers");

      }

    };

    fetchSuppliers();

  }, [token]);



  // Handle Add Product
  const handleAddItem = async (e) => {

    e.preventDefault();

    setErrorMsg("");
    setSuccessMsg("");

    if (!productName || !supplierId || !price || !quantity) {
      setErrorMsg("All fields are required");
      return;
    }

    const newProduct = {
      productName: productName.trim(),
      supplierId: parseInt(supplierId),
      price: parseFloat(price),
      quantity: parseInt(quantity)
    };

    try {

      await axios.post(
        "https://localhost:7082/api/Product",
        newProduct,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setSuccessMsg("Product added successfully!");

      setProductName("");
      setSupplierId("");
      setPrice("");
      setQuantity("");

    } catch (error) {

      setErrorMsg("Error adding product");

    }

  };


  return (

    <div className="flex justify-center items-center min-h-screen bg-gray-100">

      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">

        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Add New Product
        </h2>

        {errorMsg && (
          <div className="bg-red-100 text-red-600 p-3 rounded mb-4 text-center">
            {errorMsg}
          </div>
        )}

        {successMsg && (
          <div className="bg-green-100 text-green-600 p-3 rounded mb-4 text-center">
            {successMsg}
          </div>
        )}

        <form onSubmit={handleAddItem}>

          {/* Product Name */}

          <div className="mb-4">

            <label className="block text-gray-700 mb-1">
              Product Name
            </label>

            <input
              type="text"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              placeholder="Enter product name"
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />

          </div>


          {/* Supplier */}

          <div className="mb-4">

            <label className="block text-gray-700 mb-1">
              Supplier
            </label>

            <select
              value={supplierId}
              onChange={(e) => setSupplierId(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            >

              <option value="">Select Supplier</option>

              {suppliers.map((s) => (

                <option key={s.supplierId} value={s.supplierId}>
                  {s.supplierName}
                </option>

              ))}

            </select>

          </div>


          {/* Price */}

          <div className="mb-4">

            <label className="block text-gray-700 mb-1">
              Price
            </label>

            <input
              type="number"
              step="0.01"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="Enter price"
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />

          </div>


          {/* Quantity */}

          <div className="mb-6">

            <label className="block text-gray-700 mb-1">
              Quantity
            </label>

            <input
              type="number"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              placeholder="Enter quantity"
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />

          </div>


          {/* Buttons */}

          <div className="flex justify-between">

            <button
              type="submit"
              className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
            >
              Add Product
            </button>

            <button
              type="button"
              onClick={() => navigate("/products")}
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

export default AddItem;