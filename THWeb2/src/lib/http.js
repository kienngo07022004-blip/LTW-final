import axios from "axios";

const http = axios.create({
  baseURL: "https://twk42d-8081.csb.app/",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${localStorage.getItem("token") || ""}`,
  },
  withCredentials: true,
});

export default http;
