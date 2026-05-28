// Check if user is authenticated
export const isAuthenticated = () => {
  const token = localStorage.getItem('token');
  return !!token;
};

// Get stored token
export const getToken = () => {
  return localStorage.getItem('token');
};

// Save token
export const saveToken = (token) => {
  localStorage.setItem('token', token);
};

// Remove token (logout)
export const removeToken = () => {
  localStorage.removeItem('token');
};

// Get user data
export const getUserData = () => {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
};

// Save user data
export const saveUserData = (user) => {
  localStorage.setItem('user', JSON.stringify(user));
};

// Logout
export const logout = () => {
  removeToken();
  localStorage.removeItem('user');
};
