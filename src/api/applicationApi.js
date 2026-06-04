
// src/api/applicationApi.js
import axios from "axios";

const API_BASE_URL = "http://localhost:8081/applications"; // adjust if needed
//const API_BASE_URL = "https://connectednodes-backend-production.up.railway.app/applications"; // adjust if needed


// Create Application
export const createApplication = async (applicationData) => {
  const response = await axios.post(API_BASE_URL, applicationData);
  return response.data;
};

// Get All Applications
export const getAllApplications = async () => {
  const response = await axios.get(API_BASE_URL);
  return response.data;
};

// Get Application by ID
export const getApplicationById = async (id) => {
  const response = await axios.get(`${API_BASE_URL}/${id}`);
  return response.data;
};

// Get Application by Gig Advert ID
export const getApplicationByGigAdvertId = async (advertisedGigId) => {
  const response = await axios.get(`${API_BASE_URL}/advertisedGig/${advertisedGigId}`);
  return response.data;
};


// Update Application
export const updateApplication = async (id, applicationData) => {
  const response = await axios.put(`${API_BASE_URL}/${id}`, applicationData);
  return response.data;
};

// Delete Application
export const deleteApplication = async (id) => {
  await axios.delete(`${API_BASE_URL}/${id}`);
};


// Fetch gigs grouped by applications
export const getGroupedGigsWithApplicationCounts = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/applications-grouped-gigs`);
    return response.data;
  } catch (error) {
    console.error("Error fetching gigs with applications", error);
    throw error;
  }
};
