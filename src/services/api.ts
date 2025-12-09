import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3333", // trocar pelo IP do backend
});

export default api;
