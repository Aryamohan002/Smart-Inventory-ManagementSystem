import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Users = () => {

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const navigate = useNavigate();

  // Fetch Users
  const fetchUsers = async () => {
    try {

      const token = localStorage.getItem("token");

      const res = await axios.get(
        "https://localhost:7082/api/Users",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setUsers(res.data);
      setError(null);

    } catch (err) {
      setError(err.message);
      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  console.log(users.map(u => u.role)); 
  // Delete user
  const deleteUser = async (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (!confirmDelete) return;

    try {

      const token = localStorage.getItem("token");

      await axios.delete(
        `https://localhost:7082/api/Users/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setUsers(users.filter((u) => u.id !== id));

    } catch (err) {
      alert(err.message);
    }
  };

  if (loading) return <p className="p-6">Loading users...</p>;

  if (error)
    return (
      <div className="p-6 text-red-600 font-semibold">
        Error: {error}
      </div>
    );

  return (
    <div className="p-8">

      <h2 className="text-2xl font-bold mb-6">
        Users List
      </h2>

      <div className="flex justify-between mb-6">

        <button
          onClick={() => navigate("/registeruser")}
          className="bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-700"
        >
          Register New User
        </button>

        <button
          onClick={() => navigate("/dashboard")}
          className="bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-700"
        >
          Back
        </button>

      </div>

      <div className="overflow-x-auto">

        <table className="min-w-full border border-gray-300 bg-white shadow-md rounded-lg">

           <thead className="bg-gray-800 text-white">

            <tr>
              <th className="border px-4 py-2">No</th>
              <th className="border px-4 py-2">Username</th>
              <th className="border px-4 py-2">Email</th>
             
              <th className="border px-4 py-2">Role</th>
              <th className="border px-4 py-2">Action</th>
            </tr>

          </thead>

          <tbody>

            {users.map((user, idx) => (

              <tr key={user.id} className="hover:bg-gray-50">

                <td className="border px-4 py-2 text-center">
                  {idx + 1}
                </td>

                <td className="border px-4 py-2 text-center">
                  {user.name}
                </td>

                <td className="border px-4 py-2 text-center">
                  {user.email}
                </td>

                

                <td className="border px-4 py-2 text-center">
                  {user.role}
                </td>

                <td className="border px-4 py-2 text-center space-x-2">

                  <button
                    onClick={() => navigate(`/edituser/${user.id}`)}
                    className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteUser(user.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
};

export default Users;