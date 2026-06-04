import axios from "axios";


const API_URL_AUTH = "http://localhost:8081/api/auth/register";

const API_URL = "http://localhost:8081/api/users";

// const API_URL_AUTH = "https://connectednodes-backend-production.up.railway.app/api/auth/register";

// const API_URL = "https://connectednodes-backend-production.up.railway.app/api/users";


export const createUser = (user) => axios.post(API_URL_AUTH, user);


// READ ALL Users
export const getAllUsers = async () => {
  return await axios.get(API_URL);
};

// READ ONE User by ID
export const getUserById = async (id) => {
  return await axios.get(`${API_URL}/${id}`);
};

// READ ONE User by Email
export const getValidateUserByEmail = async (email) => {
  return await axios.get(`${API_URL}/validate-user`, {
    params: { email },
  });
};

// UPDATE User
export const updateUser = async (id, userData) => {
  return await axios.put(`${API_URL}/${id}`, userData);
};

// UPDATE Password
export const updatePassword = async (userData) => {
  return await axios.put(`${API_URL}/update-password`, userData);
};


// DELETE User
export const deleteUser = async (id) => {
  return await axios.delete(`${API_URL}/${id}`);
};


