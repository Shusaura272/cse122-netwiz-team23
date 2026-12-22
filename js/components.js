(function () {
  function escapeHtml(value) {
    if (window.NetWizUI && window.NetWizUI.escapeHtml) return window.NetWizUI.escapeHtml(value);
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function SkeletonRows(colCount = 6, rowCount = 4) {
    if (colCount && typeof colCount === "object") {
      rowCount = colCount.rowCount ?? rowCount;
      colCount = colCount.colCount ?? 6;
    }
    const cols = Math.max(1, parseInt(colCount, 10) || 6);
    const rows = Math.max(0, parseInt(rowCount, 10) || 0);
    const cells = `<td><div class="skeleton-line"></div></td>`.repeat(cols);
    return `<tr>${cells}</tr>`.repeat(rows);
  }

  function EmptyState({ title, description } = {}) {
    const safeTitle = escapeHtml(title || "Chưa có dữ liệu");
    const descHtml = description ? `<div class="text-sm text-muted mt-1">${escapeHtml(description)}</div>` : "";
    return `<div class="state-box"><div class="fw-bold">${safeTitle}</div>${descHtml}</div>`;
  }

  function PaginationBar({ page, totalPages, totalItems, pageSize } = {}) {
    const safeTotalPages = Math.max(1, parseInt(totalPages, 10) || 1);
    const safeTotalItems = Math.max(0, parseInt(totalItems, 10) || 0);
    const safePageSize = Math.max(1, parseInt(pageSize, 10) || 1);
    const finalTotalPages = combosTotalPages(totalPages, totalItems, safePageSize, safeTotalPages);
    const safePage = Math.min(Math.max(1, parseInt(page, 10) || 1), finalTotalPages);
    const summary = `Hiển thị trang ${safePage} / ${finalTotalPages} (${safeTotalItems} mục)`;
    if (finalTotalPages <= 1) {
      return `<div class="pagination-bar"><span class="text-sm text-muted">${summary}</span></div>`;
    }
    const pageButtons = [];
    for (let p = 1; p <= finalTotalPages; p += 1) {
      const isCurrent = p === safePage;
      pageButtons.push(`<button type="button" class="btn ${isCurrent ? "btn-primary" : "btn-secondary"} btn-sm" data-page="${p}"${isCurrent ? ' aria-current="page"' : ""}>${p}</button>`);
    }
    return `<div class="pagination-bar"><span class="text-sm text-muted">${summary}</span><div class="flex gap-2 flex-wrap items-center"><button type="button" class="btn btn-secondary btn-sm" data-page="${safePage - 1}"${safePage <= 1 ? " disabled" : ""}>Trước</button>${pageButtons.join("")}<button type="button" class="btn btn-secondary btn-sm" data-page="${safePage + 1}"${safePage >= finalTotalPages ? " disabled" : ""}>Sau</button></div></div>`;
  }

  function combosTotalPages(totalPages, totalItems, pageSize, fallback) {
    const fromTotalPages = parseInt(totalPages, 10);
    const fromItems = totalItems !== undefined && totalItems !== null ? Math.ceil(Math.max(0, parseInt(totalItems, 10) || 0) / pageSize) : 0;
    if (fromItems > 0 && fromTotalPages > 0) return Math.max(fromItems, fromTotalPages);
    if (fromItems > 0) return fromItems;
    if (fromTotalPages > 0) return fromTotalPages;
    return fallback;
  }

  window.NetWizComponents = {
    SkeletonRows,
    EmptyState,
    PaginationBar
  };
})();
