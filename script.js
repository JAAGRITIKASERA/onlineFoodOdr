document.addEventListener("DOMContentLoaded", () => {
  const badge = document.getElementById("cart-badge");
  // baseline (initial) count from markup
  const baseCount = parseInt(0, 10) || 0;

  // update the badge to reflect base + currently added buttons
  function refreshBadge() {
    const addedCount = document.querySelectorAll(".order-btn.added").length;
    const total = baseCount + addedCount;
    badge.innerText = total;

    if (total > 0) {
      badge.classList.remove("text-bg-secondary");
      badge.classList.add("text-bg-info");
    } else {
      badge.classList.remove("text-bg-info");
      badge.classList.add("text-bg-secondary");
    }
  }

  // delegate click on order buttons
  document.body.addEventListener("click", (e) => {
    const btn = e.target.closest(".order-btn");
    if (!btn) return;
    e.preventDefault();

    if (btn.classList.contains("added")) {
      // undo
      btn.classList.remove("added", "btn-success");
      btn.classList.add("btn-primary");
      btn.innerText = "Order Now";
    } else {
      // mark as added
      btn.classList.add("added");
      btn.classList.remove("btn-primary");
      btn.classList.add("btn-success");
      btn.innerText = "Added";
    }

    refreshBadge();
  });

  // initial sync (in case markup had a nonzero base)
  refreshBadge();
});