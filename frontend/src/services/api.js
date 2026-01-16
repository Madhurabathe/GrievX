const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

class ApiService {
  constructor() {
    this.baseURL = `${API_BASE_URL}/api/v1`;
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const config = {
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      // Handle non-JSON responses
      let data;
      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        data = await response.json();
      } else {
        data = { message: await response.text() };
      }

      if (!response.ok) {
        throw new Error(data.message || `HTTP error! status: ${response.status}`);
      }

      return data;
    } catch (error) {
      console.error('API Request failed:', error);
      throw error;
    }
  }

  // Auth endpoints
  async login(email, password) {
    return this.request('/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  async register(userData) {
    return this.request('/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  async logout() {
    return this.request('/logout', {
      method: 'GET',
    });
  }

  async getProfile() {
    return this.request('/me');
  }

  async updatePassword(passwords) {
    return this.request('/password/update', {
      method: 'PUT',
      body: JSON.stringify(passwords),
    });
  }

  async forgotPassword(email) {
    return this.request('/password/forgot', {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
  }

  async resetPassword(token, password, confirmPassword) {
    return this.request(`/password/reset/${token}`, {
      method: 'PUT',
      body: JSON.stringify({ password, confirmPassword }),
    });
  }

  // Complaint endpoints
  async createComplaint(complaintData) {
    return this.request('/complaints', {
      method: 'POST',
      body: JSON.stringify(complaintData),
    });
  }

  async getMyComplaints() {
    return this.request('/complaints/me');
  }

  async getAllComplaints() {
    return this.request('/complaints');
  }

  async updateComplaintStatus(id, status) {
    return this.request(`/complaints/${id}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    });
  }

  async addRating(id, rating) {
    return this.request(`/complaints/${id}/rating`, {
      method: 'PUT',
      body: JSON.stringify({ rating }),
    });
  }

  async sendMessage(id, message) {
    return this.request(`/complaints/${id}/message`, {
      method: 'PUT',
      body: JSON.stringify({ message }),
    });
  }

  async getComplaintById(id) {
    return this.request(`/complaints/${id}`);
  }

  async addChatMessage(id, sender, message) {
    return this.request(`/complaints/${id}/chat`, {
      method: 'POST',
      body: JSON.stringify({ sender, message }),
    });
  }

  async deleteComplaint(id) {
    return this.request(`/complaints/${id}`, {
      method: 'DELETE',
    });
  }

  // User management endpoints (for admin)
  async getAllUsers() {
    return this.request('/users');
  }

  async updateUserRole(id, role) {
    return this.request(`/users/${id}/role`, {
      method: 'PUT',
      body: JSON.stringify({ role }),
    });
  }
}

export default new ApiService();