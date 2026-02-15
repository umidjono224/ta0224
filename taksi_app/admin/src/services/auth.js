// Authentication service for JWT token management
export const authService = {
  setToken: (token, adminName) => {
    localStorage.setItem('adminToken', token);
    localStorage.setItem('adminName', adminName);
  },

  getToken: () => {
    return localStorage.getItem('adminToken');
  },

  getAdminName: () => {
    return localStorage.getItem('adminName');
  },

  isAuthenticated: () => {
    return !!localStorage.getItem('adminToken');
  },

  logout: () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminName');
  },

  // Decode JWT token (basic implementation)
  decodeToken: (token) => {
    try {
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split('')
          .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
          .join('')
      );
      return JSON.parse(jsonPayload);
    } catch (error) {
      return null;
    }
  },

  // Check if token is expired
  isTokenExpired: (token) => {
    const decoded = authService.decodeToken(token);
    if (!decoded || !decoded.exp) return true;
    return Date.now() >= decoded.exp * 1000;
  },
};

export default authService;
