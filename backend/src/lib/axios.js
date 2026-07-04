import { axiosInstance } from "../lib/axios.js";

// example usage
const res = await axiosInstance.post("/auth/login", { email, password });