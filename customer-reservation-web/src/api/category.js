import axios from "axios";

const API_URL = "http://localhost:8000/api";

export async function fetchCategories() {
  try {
    const res = await axios.get(`${API_URL}/category`);
    return res.data;
  } catch (error) {
    console.error("API fetchCategories error:", error);
    return [];
  }
}
