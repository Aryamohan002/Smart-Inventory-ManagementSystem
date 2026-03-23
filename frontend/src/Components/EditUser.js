import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { jwtDecode } from "jwt-decode"; // ✅ named import

const EditUser = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "User"
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [canEdit, setCanEdit] = useState(false);

  // Decode token to get role
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      setError("No token found. You are not authorized.");
      return;
    }

    try {
      const decoded = jwtDecode(token); // ✅ named import
      console.log("Decoded token:", decoded);
      const role = decoded.role || "";
      setCanEdit(role === "Admin"); // Only Admin can edit
    } catch (err) {
      setError("Invalid token. You are not authorized.");
    }
  }, []);

  // Fetch user details
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get(`https://localhost:7082/api/Users/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setUser({
          name: res.data.name,
          email: res.data.email,
          password: "",
          confirmPassword: "",
          role: res.data.role || ""
        });
      } catch (err) {
        setError("Failed to fetch user. Are you authorized?");
      }
    };
    fetchUser();
  }, [id]);

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!canEdit) {
      setError("You are not authorized to update this user.");
      return;
    }

    if (user.password !== user.confirmPassword) {
      setError("Password and Confirm Password do not match.");
      return;
    }

    try {
      const token = localStorage.getItem("token");
      await axios.put(
        `https://localhost:7082/api/Users/${id}`,
        {
          name: user.name,
          email: user.email,
          password: user.password,
          role: user.role
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setSuccess("User updated successfully!");
      setTimeout(() => navigate("/users"), 1000);
    } catch (err) {
      setError("Failed to update user. Are you authorized?");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 bg-white p-6 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Edit User</h2>

      {error && <div className="bg-red-100 text-red-700 px-4 py-2 rounded mb-4">{error}</div>}
      {success && <div className="bg-green-100 text-green-700 px-4 py-2 rounded mb-4">{success}</div>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Name</label>
          <input
            type="text"
            name="name"
            value={user.name}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
            disabled={!canEdit}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Email</label>
          <input
            type="email"
            name="email"
            value={user.email}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
            disabled={!canEdit}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Password</label>
          <input
            type="password"
            name="password"
            value={user.password}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
            disabled={!canEdit}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Confirm Password</label>
          <input
            type="password"
            name="confirmPassword"
            value={user.confirmPassword}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
            disabled={!canEdit}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Role</label>
          <input
            type="text"
            name="role"
            value={user.role}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
            disabled={!canEdit}
          />
        </div>

        {canEdit ? (
          <div className="flex gap-3 pt-3">
            <button type="submit" className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800">Update User</button>
            <button type="button" onClick={() => navigate("/users")} className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600">Cancel</button>
          </div>
        ) : (
          <div className="mt-4 text-red-600 font-medium">You are not authorized to edit this user.</div>
        )}
      </form>
    </div>
  );
};

export default EditUser;