import axios from 'axios';

const API_BASE = 'http://localhost:5000/api';

export const api = {
  uploadFile: async (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    const response = await axios.post(`${API_BASE}/documents/upload`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  },

  uploadUrl: async (url: string) => {
    const response = await axios.post(`${API_BASE}/documents/url`, { url });
    return response.data;
  },

  getDocuments: async () => {
    const response = await axios.get(`${API_BASE}/documents`);
    return response.data;
  },

  deleteDocument: async (id: string) => {
    const response = await axios.delete(`${API_BASE}/documents/${id}`);
    return response.data;
  },

  getGraph: async () => {
    const response = await axios.get(`${API_BASE}/graph`);
    return response.data;
  },

  searchGraph: async (query: string) => {
    const response = await axios.get(`${API_BASE}/graph/search`, { params: { q: query } });
    return response.data;
  },

  getGraphStats: async () => {
    const response = await axios.get(`${API_BASE}/graph/stats`);
    return response.data;
  },

  clearGraph: async () => {
    const response = await axios.delete(`${API_BASE}/graph/clear`);
    return response.data;
  },

  askQuestion: async (question: string) => {
    const response = await axios.post(`${API_BASE}/query/ask`, { question });
    return response.data;
  },

  executeCypher: async (query: string) => {
    const response = await axios.post(`${API_BASE}/query/cypher`, { query });
    return response.data;
  }
};