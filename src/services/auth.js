import { apiRequest } from './api';

export const login = (email, password) => apiRequest('/login', { method: 'POST', body: { email, password } });

export const register = (values) => apiRequest('/register', { method: 'POST', body: values });

export const logout = () => apiRequest('/logout', { method: 'POST' });

export const getCurrentUser = () => apiRequest('/user');

export const forgotPassword = (email) => apiRequest('/forgot-password', { method: 'POST', body: { email } });

export const resetPassword = (values) => apiRequest('/reset-password', { method: 'POST', body: values });
