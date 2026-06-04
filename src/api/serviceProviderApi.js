import axios from "axios";

const API_URL = "http://localhost:8081/api/auth/register/service-providers";
//const API_URL = "https://connectednodes-backend-production.up.railway.app/api/auth/register/service-providers";

export const getAllProviders = () => axios.get(API_URL);
export const getProviderById = (id) => axios.get(`${API_URL}/${id}`);
export const createProvider = (provider) => axios.post(API_URL, provider);
export const updateProvider = (id, provider) => axios.put(`${API_URL}/${id}`, provider);
export const deleteProvider = (id) => axios.delete(`${API_URL}/${id}`);
