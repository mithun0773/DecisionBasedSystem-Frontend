import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_URL ;
export const getDecision = async (query) => {
  const res = await axios.post(`${BASE_URL}/api/decision`, { query });
  return res.data;
};
