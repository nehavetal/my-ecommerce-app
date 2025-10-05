import axios from "axios";

const apiClient = axios.create({
  baseURL: "http://localhost:8080/api/products", // This URL matches the backend
  timeout: 5000,
});

const get = async (endpoint, params = {}) => {
  try {
    const response = await apiClient.get(endpoint, { params });
    return response.data;
  } catch (error) {
    if (error.response) {
      console.error(`GET ${endpoint} failed with status ${error.response.status}:`, error.response.data);
    } else if (error.request) {
      console.error(`GET ${endpoint} failed: No response received`);
    } else {
      console.error(`GET ${endpoint} failed:`, error.message);
    }
    throw error;
  }
};

const post = async (endpoint, payload) => {
  try {
    const response = await apiClient.post(endpoint, payload);
    return response.data;
  } catch (error) {
    console.error(`POST ${endpoint} failed:`, error);
    throw error;
  }
};

const put = async (endpoint, payload) => {
  try {
    const response = await apiClient.put(endpoint, payload);
    return response.data;
  } catch (error) {
    console.error(`PUT ${endpoint} failed:`, error);
    throw error;
  }
};

const del = async (endpoint) => {
  try {
    const response = await apiClient.delete(endpoint);
    return response.data;
  } catch (error) {
    console.error(`DELETE ${endpoint} failed:`, error);
    throw error;
  }
};


export const getAllProducts = () => get("/getp");

export const getProductsByCategory = (category) => get("/getAllpc", { category });

export const getProductsByPriceLess = (price) => get("/getAllprl", { price });

export const getProductsByPriceGreater = (price) => get("/getAllprg", { price });

export const searchProductsByName = (name) => get("/search", { name });

export const saveProduct = (product) => post("/save", product);

export const updateProduct = (id, updatedProduct) => put(`/updateProduct/${id}`, updatedProduct);

export const deleteProduct = (id) => del(`/deleteProduct/${id}`);
