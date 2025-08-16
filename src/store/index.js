// src/store/index.js
import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';

const store = configureStore({
  reducer: {
    auth: authReducer,
  },
  // ⛳ CRA-ում օգտագործում ենք NODE_ENV
  devTools: process.env.NODE_ENV !== 'production',
});

export default store;
