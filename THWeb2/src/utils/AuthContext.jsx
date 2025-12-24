import { jwtDecode } from "jwt-decode";

export const isAuth = () => {
  const token = localStorage.getItem("token");
  return !!token;
};

export const getUserInfo = () => {
  const token = localStorage.getItem("token");
  if (!token) return null;
  try {
    const decoder = jwtDecode(token);
    return {
      userId: decoder.userId,
      login_name: decoder.login_name,
    };
  } catch (error) {
    console.error("Invalid token:", error);
    return null;
  }
};
