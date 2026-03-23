import { jwtDecode } from "jwt-decode";

export const UserRole = () => {
  const token = localStorage.getItem("token");
  if (!token) return null;

  const decoded = jwtDecode(token);
  return decoded["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"];
};

export default UserRole;