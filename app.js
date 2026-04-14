
// Region 1: Imports & Global Variables
import { fetchProducts } from "./productService.js";
import { filterProductsByCategory } from "./productService.js";

let allProducts = []; // Lưu toàn bộ sản phẩm đã tải

// Region 2: Event Handler Assignments
document.addEventListener("DOMContentLoaded", () => {
  const btnLoad = document.getElementById("btn-load");
  const selectCategory = document.getElementById("select-category");

  btnLoad.addEventListener("click", handleLoadProducts());
  selectCategory.addEventListener("change", handleFilterChange);
});

// Region 3: Handler Functions

async function handleLoadProducts() {
  // --- Collect ---
  const btnLoad = document.getElementById("btn-load");
  const selectCategory = document.getElementById("select-category");

  // --- Validate / UI feedback ---
  btnLoad.textContent = "Đang tải...";
  btnLoad.disabled = true;
  showMessage("Đang tải dữ liệu từ API...");

  // --- Process ---
  try {
    allProducts = await fetchProducts();

    populateCategoryDropdown(allProducts, selectCategory);
    displayProducts(allProducts);
    showMessage(`Đã tải ${allProducts.length} sản phẩm.`, "success");
  } catch (error) {
    showMessage(`Lỗi: ${error.message}`, "error");
  } finally {
    btnLoad.textContent = "Tải sản phẩm";
    btnLoad.disabled = false;
  }
}

function handleFilterChange() {
  // --- Collect ---
  const category = document.getElementById("select-category").value;

  // --- Validate ---
  if (allProducts.length === 0) return;

  // --- Process ---
  const filtered = filterProductsByCategory(allProducts, category);
  displayProducts(filtered);
  showMessage(
    category === "all"
      ? `Hiển thị tất cả ${filtered.length} sản phẩm.`
      : `Tìm thấy ${filtered.length} sản phẩm trong danh mục "${category}".`,
    "success"
  );
}

// Region 4: Utility Functions

/**
 * Hiển thị danh sách sản phẩm ra #product-list
 * @param {Product[]} products
 */
function displayProducts(products) {
  const container = document.getElementById("product-list");
  container.innerHTML = "";

  if (products.length === 0) {
    container.innerHTML = `<p class="empty-msg">Không có sản phẩm nào.</p>`;
    return;
  }

  products.forEach((product) => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${product.image}" alt="${product.title}" />
      <div class="card-body">
        <span class="category-tag">${product.category}</span>
        <h3>${product.title}</h3>
        <p class="price">$${product.price.toFixed(2)}</p>
        <p class="info-text">${product.getProductInfo()}</p>
      </div>
    `;
    container.appendChild(card);
  });
}

/**
 * Điền các danh mục duy nhất vào dropdown
 * @param {Product[]} products
 * @param {HTMLSelectElement} selectEl
 */
function populateCategoryDropdown(products, selectEl) {
  const categories = ["all", ...new Set(products.map((p) => p.category))];
  selectEl.innerHTML = categories
    .map((cat) => `<option value="${cat}">${cat === "all" ? "Tất cả danh mục" : cat}</option>`)
    .join("");
}

/**
 * Hiển thị thông báo trạng thái
 * @param {string} msg
 * @param {"info"|"success"|"error"} type
 */
function showMessage(msg, type = "info") {
  const el = document.getElementById("status-msg");
  el.textContent = msg;
  el.className = `status-msg ${type}`;
}
