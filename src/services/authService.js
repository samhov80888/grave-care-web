import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
});

// Register
export const register = async (data) => {
  const res = await API.post('/register', data);
  return res.data;
};

// Login
export const login = async (data) => {
  const res = await API.post('/login', data);
  return res.data;
};
