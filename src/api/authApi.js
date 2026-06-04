import axios from "axios";

const API_URL = "http://localhost:8081/api/auth";
//const API_URL = "https://connectednodes-backend-production.up.railway.app/api/auth";

export const login = (data) => {
  return axios.post(`${API_URL}/login`, data);
};

