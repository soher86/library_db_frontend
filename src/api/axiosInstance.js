import axios from "axios";

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "https://library-strapi.onrender.com/api",
});

export default axiosInstance;