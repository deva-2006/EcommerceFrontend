import "./admin-common.js";
import api from "./api.js";
import { showToast } from "../components/toast.js";
import { confirmModal } from "../components/modal.js";
import { renderFooter } from "../components/footer.js";

const listEl = document.getElementById("reviewsList");
const productSelect = document.getElementById("productFilterSelect");
const ratingSelect = document.getElementById("ratingFilterSelect");

const statTotalEl = document.getElementById("statTotalReviews");
const statAvgEl = document.getElementById("statAvgRating");
const statFiveStarEl = document.getElementById("statFiveStar");
const statOneStarEl = document.getElementById("statOneStar");

let productsMap = {};
let allReviews = [];

function renderStars(rating) {
  let stars = "";
  for (let i = 1; i <= 5; i++) {
    stars += `<span style="color:${i <= rating ? '#f59e0b' : 'var(--border)'}; font-size:16px;">★</span>`;
  }
  return `<div style="display:flex; gap:2px;">${stars}</div>`;
}

function updateStats(reviews) {
  if (!reviews || reviews.length === 0) {
    if (statTotalEl) statTotalEl.textContent = "0";
    if (statAvgEl) statAvgEl.textContent = "0.0";
    if (statFiveStarEl) statFiveStarEl.textContent = "0";
    if (statOneStarEl) statOneStarEl.textContent = "0";
    return;
  }

  const total = reviews.length;
  const sum = reviews.reduce((acc, r) => acc + (r.rating || 0), 0);
  const avg = (sum / total).toFixed(1);
  const fiveStars = reviews.filter(r => r.rating === 5).length;
  const oneStars = reviews.filter(r => r.rating === 1).length;

  if (statTotalEl) statTotalEl.textContent = total;
  if (statAvgEl) statAvgEl.textContent = avg;
  if (statFiveStarEl) statFiveStarEl.textContent = fiveStars;
  if (statOneStarEl) statOneStarEl.textContent = oneStars;
}

function renderReviews(reviews) {
  if (!reviews || reviews.length === 0) {
    listEl.innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1; padding: 48px 24px; text-align:center;">
        <div class="empty-state-icon" style="font-size: 40px; margin-bottom:12px;">💬</div>
        <h3 class="empty-state-title" style="font-size:1.2rem; font-weight:700;">No customer reviews found</h3>
        <p class="empty-state-desc" style="color:var(--text-muted);">Reviews submitted by buyers will appear here for moderation.</p>
      </div>`;
    return;
  }

  listEl.innerHTML = reviews
    .map((r) => {
      const pName = productsMap[r.productId] || r.productId || "Product";
      const dateStr = r.createdAt ? new Date(r.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "";
      return `
        <div class="admin-item-card" data-review-id="${r.reviewId}" style="display:flex; flex-direction:column; gap:12px; padding:18px; background:var(--surface); border:1px solid var(--border); border-radius:var(--radius-lg); position:relative;">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:8px;">
            <div>
              <div style="display:flex; align-items:center; gap:8px;">
                <span style="font-weight:700; color:var(--text); font-size:15px;">${r.userName || "Customer"}</span>
                ${r.verifiedBuyer ? `<span class="badge badge-success" style="font-size:11px; padding:2px 8px; border-radius:12px; background:var(--success-soft); color:var(--success);">Verified Buyer</span>` : ""}
              </div>
              <a href="/product.html?id=${r.productId}" target="_blank" style="font-size:13px; color:var(--accent); text-decoration:none; font-weight:500; display:inline-block; margin-top:2px;">
                📦 ${pName}
              </a>
            </div>
            <div style="display:flex; align-items:center; gap:12px;">
              ${renderStars(r.rating)}
              <button class="btn btn-ghost btn-sm delete-review-btn" data-id="${r.reviewId}" style="color:var(--danger, #ef4444); padding:4px 8px;" title="Delete Review">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
                Delete
              </button>
            </div>
          </div>
          <p style="font-size:14px; color:var(--text-secondary); line-height:1.5; background:var(--surface-2); padding:12px; border-radius:var(--radius-md); margin:0;">
            "${r.comment || "No comment left."}"
          </p>
          <div style="font-size:12px; color:var(--text-muted); text-align:right;">
            ${dateStr}
          </div>
        </div>
      `;
    })
    .join("");

  listEl.querySelectorAll(".delete-review-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const reviewId = btn.dataset.id;
      const ok = await confirmModal("Delete customer review?", "This action will permanently remove the review.");
      if (!ok) return;

      try {
        await api.delete(`/reviews/${reviewId}`);
        showToast("Review deleted successfully", "success");
        allReviews = allReviews.filter(r => r.reviewId !== reviewId);
        filterAndRender();
      } catch (err) {
        showToast(err.response?.data?.message || "Failed to delete review", "error");
      }
    });
  });
}

function filterAndRender() {
  let filtered = [...allReviews];
  const pId = productSelect.value;
  const ratingVal = ratingSelect.value;

  if (pId !== "all") {
    filtered = filtered.filter(r => r.productId === pId);
  }
  if (ratingVal !== "all") {
    filtered = filtered.filter(r => r.rating === parseInt(ratingVal));
  }

  updateStats(filtered);
  renderReviews(filtered);
}

productSelect?.addEventListener("change", filterAndRender);
ratingSelect?.addEventListener("change", filterAndRender);

async function loadData() {
  listEl.innerHTML = `
    <div class="skeleton skeleton-row" style="height:100px; margin-bottom:12px;"></div>
    <div class="skeleton skeleton-row" style="height:100px;"></div>`;

  try {
    const prodRes = await api.get("/products").catch(() => ({ data: [] }));
    const products = prodRes.data || [];

    productsMap = {};
    productSelect.innerHTML = `<option value="all">All Products (${products.length})</option>`;

    products.forEach((p) => {
      productsMap[p.productId] = p.name;
      const opt = document.createElement("option");
      opt.value = p.productId;
      opt.textContent = p.name;
      productSelect.appendChild(opt);
    });

    allReviews = [];

    // Fetch reviews for all products in parallel
    await Promise.all(
      products.map(async (p) => {
        try {
          const revRes = await api.get(`/reviews/product/${p.productId}`);
          if (revRes && revRes.data && Array.isArray(revRes.data)) {
            allReviews.push(...revRes.data);
          }
        } catch {}
      })
    );

    allReviews.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));

    filterAndRender();
  } catch (err) {
    listEl.innerHTML = `<p class="error">Failed to load reviews. ${err.message || ""}</p>`;
  }
}

loadData();
renderFooter();
