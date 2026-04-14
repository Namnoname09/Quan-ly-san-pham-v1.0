// ============================================================
// Region 1: Imports & Constants
// ============================================================
import { Product } from "./product.js";

const API_URL = "https://dummyjson.com/products?limit=20";

// ============================================================
// Region 2: Service Functions
// ============================================================

/**
 * Fetch danh sách sản phẩm từ API và trả về mảng Product objects
 * @returns {Promise<Product[]>}
 */
export async function fetchProducts() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error(`Lỗi API: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();

  // Map raw API data => Product instances
  return data.products.map(
    (item) =>
      new Product(
        item.id,
        item.title,
        item.price,
        item.category,
        item.description,
        item.thumbnail
      )
  );
}

/**
 * Lọc danh sách sản phẩm theo danh mục
 * @param {Product[]} products - Mảng sản phẩm
 * @param {string} category - Danh mục cần lọc ("all" = lấy tất cả)
 * @returns {Product[]}
 */
export function filterProductsByCategory(products, category) {
  if (category === "all") return products;
  return products.filter((p) => p.category === category);
}
