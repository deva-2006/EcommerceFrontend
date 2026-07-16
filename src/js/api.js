import axios from "axios";
import { getAccessToken } from "./auth.js";

// Base URL of your API Gateway (HTTP API) — update to your actual invoke URL
const BASE_URL = "https://73svzbgcrf.execute-api.us-east-1.amazonaws.com";

const api = axios.create({
  baseURL: BASE_URL
});

// ---- Simple product list cache (sessionStorage, 60s TTL) ----
// Avoids re-invoking product-service Lambda every time Home is revisited
// within the same browsing session.
const PRODUCTS_CACHE_KEY = "cache:products";
const PRODUCTS_TTL_MS = 60_000;

export async function getProductsCached() {
  const cached = sessionStorage.getItem(PRODUCTS_CACHE_KEY);
  if (cached) {
    const { data, timestamp } = JSON.parse(cached);
    if (Date.now() - timestamp < PRODUCTS_TTL_MS) {
      return { data };
    }
  }
  const res = await api.get("/products");
  sessionStorage.setItem(
    PRODUCTS_CACHE_KEY,
    JSON.stringify({ data: res.data, timestamp: Date.now() })
  );
  return res;
}

export function invalidateProductsCache() {
  sessionStorage.removeItem(PRODUCTS_CACHE_KEY);
}

// Attach JWT access token to every outgoing request
api.interceptors.request.use(async (config) => {
  const token = await getAccessToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Basic response error logging (expand later per page if needed)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API error:", error.response?.status, error.response?.data);
    return Promise.reject(error);
  }
);

// ---- Upload image to S3 via presigned URL ----
// Returns the public URL of the uploaded image, or null if no file given.
export async function uploadProductImage(file) {
  if (!file) return null;

  const { data } = await api.get("/products/upload-url", {
    params: { fileName: file.name, contentType: file.type }
  });

  // Upload directly to S3 — NOT through api.js, since this needs no
  // Authorization header and goes straight to the presigned S3 URL.
  await axios.put(data.uploadUrl, file, {
    headers: { "Content-Type": file.type }
  });

  return data.publicUrl;
}

export default api;
