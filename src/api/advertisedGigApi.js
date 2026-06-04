// src/api/advertisedGigApi.js
import axios from "axios";

const API_URL = "http://localhost:8081/api/advertised-gigs";
//const API_URL = "https://connectednodes-backend-production.up.railway.app/api/advertised-gigs";

export const getAllGigs = () => axios.get(API_URL);
export const getGigById = (id) => axios.get(`${API_URL}/${id}`);

// Accepts { data, files } and builds FormData
export const createGig = async ({ data, files }) => {
  const formData = new FormData();
  formData.append("data", JSON.stringify(data));

  if (files && files.length > 0) {
    files.forEach((file) => {
      formData.append("files", file);
    });
  }

  return axios.post(API_URL, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};

export const updateGig = (id, gig) => axios.put(`${API_URL}/${id}`, gig);
export const deleteGig = (id) => axios.delete(`${API_URL}/${id}`);
// Fetch gigs for a specific serviceOfferer
export const getGigsByUserId = async (userId) => {
  return axios.get(`${API_URL}/user/${userId}`);
};
