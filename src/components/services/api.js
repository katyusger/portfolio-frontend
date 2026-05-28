import axios from "axios";

const API_URL = "https://portfolio-backend-qdxs.onrender.com";

export const sendMessage = async (data) => {
  return await axios.post(`${API_URL}/messages`, data);
};