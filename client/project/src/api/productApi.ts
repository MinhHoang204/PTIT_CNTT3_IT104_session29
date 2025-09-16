import { Product } from "../types/product";

const API_URL = "http://localhost:8000/product";

export const getAllProduct = async (): Promise<Product[]> => {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error("Lỗi khi gọi API");
    }
    const data: Product[] = await response.json();
    console.log("Danh sách sản phẩm:", data); 
    return data;
  } catch (error) {
    console.error("Error:", error);
    return [];
  }
};
