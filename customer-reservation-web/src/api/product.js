import axios from "axios";

const API_URL = "http://localhost:8000/api"; // đổi theo backend của bạn

export async function fetchProducts(category = "all", limit = 20) {
  try {
    const params = { limit };
    if (category !== "all") {
      params.category = category; // gửi category lên backend
    }

    const res = await axios.get(`${API_URL}/products`, { params });
    return res.data; // backend trả đúng products đã lọc
  } catch (error) {
    console.error("API fetchProducts error:", error);
    return [];
  }
}

export async function fetchProductById(id) {
  try {
    const res = await axios.get(`${API_URL}/product/${id}`);
    return res.data;
  } catch (error) {
    console.error("API fetchProductById error:", error);
    return null;
  }
}
