import axios from "axios";

const API = axios.create({
  baseURL: "https://blog-app-backend-production-9d6d.up.railway.app",
  headers: {
    "Content-Type": "application/json",
  },
});

export default API;
