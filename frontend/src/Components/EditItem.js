import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

const EditItem = () => {

  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState({
    productName: "",
    supplierId: "",
    price: "",
    quantity: "",
  });

  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const token = localStorage.getItem("token");

  // Fetch product + suppliers
  useEffect(() => {

    const fetchData = async () => {

      try {

        const productRes = await axios.get(
          `https://localhost:7082/api/Product/${id}`,
          {
            headers: { Authorization: `Bearer ${token}` }
          }
        );

        const supplierRes = await axios.get(
          "https://localhost:7082/api/Supplier",
          {
            headers: { Authorization: `Bearer ${token}` }
          }
        );

        setSuppliers(supplierRes.data);

        setProduct({
          productName: productRes.data.productName,
          supplierId: productRes.data.supplierId,
          price: productRes.data.price,
          quantity: productRes.data.quantity
        });

      } catch (err) {

        setError("Failed to load data");

      } finally {

        setLoading(false);

      }

    };

    fetchData();

  }, [id, token]);


  // Handle input change
  const handleChange = (e) => {

    const { name, value } = e.target;

    setProduct((prev) => ({
      ...prev,
      [name]: value
    }));

  };


  // Submit update
  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await axios.put(
        `https://localhost:7082/api/Product/${id}`,
        {
          productName: product.productName,
          supplierId: Number(product.supplierId),
          price: Number(product.price),
          quantity: Number(product.quantity)
        },
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      setSuccess("Product updated successfully!");

      setTimeout(() => {
        navigate("/products");
      }, 1200);

    } catch (err) {

      setError("Update failed");

    }

  };

  if (loading) return <p className="text-center mt-10">Loading...</p>;

  return (

    <div className="flex justify-center items-center min-h-screen bg-gray-100">

      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">

        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Edit Product
        </h2>

        {error && (
          <div className="bg-red-100 text-red-600 p-3 rounded mb-4 text-center">
            {error}
          </div>
        )}

        {success && (
          <div className="bg-green-100 text-green-600 p-3 rounded mb-4 text-center">
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit}>

          {/* Product Name */}

          <div className="mb-4">
            <label className="block text-gray-700 mb-1">
              Product Name
            </label>

            <input
              type="text"
              name="productName"
              value={product.productName}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
              required
            />
          </div>


          {/* Supplier */}

          <div className="mb-4">

            <label className="block text-gray-700 mb-1">
              Supplier
            </label>

            <select
              name="supplierId"
              value={product.supplierId}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
              required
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
              name="price"
              value={product.price}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
              required
            />

          </div>


          {/* Quantity */}

          <div className="mb-6">

            <label className="block text-gray-700 mb-1">
              Quantity
            </label>

            <input
              type="number"
              name="quantity"
              value={product.quantity}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
              required
            />

          </div>


          {/* Buttons */}

          <div className="flex justify-between">

            <button
              type="submit"
              className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
            >
              Update Product
            </button>

            <button
              type="button"
              onClick={() => navigate("/products")}
              className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600"
            >
              Cancel
            </button>

          </div>

        </form>

      </div>

    </div>

  );
};

export default EditItem;