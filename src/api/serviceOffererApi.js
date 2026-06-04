import axios from "axios";


const API_URL = "http://localhost:8081/api/auth/register/service-offerers";
//const API_URL = "https://connectednodes-backend-production.up.railway.app/api/auth/register/service-offerers";


export const getAllOfferers = () => axios.get(API_URL);
export const getOffererById = (id) => axios.get(`${API_URL}/${id}`);
export const createOfferer = (offerer) => axios.post(API_URL, offerer);
export const updateOfferer = (id, offerer) => axios.put(`${API_URL}/${id}`, offerer);
export const deleteOfferer = (id) => axios.delete(`${API_URL}/${id}`);
