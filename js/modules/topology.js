/* ==========================================================================
   NetWiz — Interactive SVG Drag-and-Drop Network Topology Editor
   Supports Student Topology Editor & Teacher Template Builder
   ========================================================================== */
(function () {
  const DEVICE_META = {
    PC: { ico: "💻", color: "#3b82f6", needsIp: true, defaultIp: "192.168.1." },
    Switch: { ico: "🔀", color: "#f59e0b", needsIp: false, defaultIp: "" },
    Router: { ico: "🌐", color: "#10b981", needsIp: true, defaultIp: "192.168.1.1" },
    Hub: { ico: "📡", color: "#ef4444", needsIp: false, defaultIp: "" },
    Server: { ico: "🖥️", color: "#8b5cf6", needsIp: true, defaultIp: "10.0.0.100" }
  };

  function initTopologyEditor(containerId, options = {}) {
    const root = document.getElementById(containerId);
    if (!root) return;

    const isTeacher = !!options.isTeacher;
    let topologies = [];
    let currentTopoId = null;
    let nodes = [];
    let links = [];
    let selectedNodeId = null;
    let linkMode = false;
    let linkSourceId = null;
    let dragging = null;

    root.innerHTML = `
      <div class="card mb-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex flex-wrap items-center gap-2">
            <select id="topoLoadSelect" class="form-select" style="width:auto;min-width:220px;"></select>
            <input id="topoNameInput" class="form-control" style="width:240px;" placeholder="Tên sơ đồ tô pô..." />
            <select id="topoProtoSelect" class="form-select" style="width:auto;">
              <option value="HTTP">Giao thức: HTTP</option>
              <option value="HTTPS">Giao thức: HTTPS</option>
              <option value="DNS">Giao thức: DNS</option>
              <option value="ICMP">Giao thức: ICMP</option>
            </select>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <button class="btn btn-secondary btn-sm" id="topoLinkModeBtn">🔗 Chế độ nối dây: TẮT</button>
            <button class="btn btn-outline btn-sm" id="topoCheckBtn">🩺 Kiểm tra kết nối</button>
            <button class="btn btn-secondary btn-sm" id="topoDraftBtn">💾 Lưu nháp</button>
            <button class="btn btn-primary btn-sm" id="topoSaveBtn">${isTeacher ? "📤 Lưu tô pô mẫu" : "✅ Lưu sơ đồ"}</button>
            <button class="btn btn-danger btn-sm" id="topoClearBtn">🗑️ Xóa trắng</button>
          </div>
        </div>
      </div>

      <div id="topoValidationBox" style="display:none;"></div>

      <div class="topo-workspace">
        <!-- Left Palette -->
        <div class="card">
          <h3 class="card-title mb-3">🧰 Thiết bị mạng</h3>
          <p class="text-sm text-muted mb-3">Bấm thiết bị để thêm vào canvas, sau đó kéo thả để sắp xếp.</p>
          ${Object.entries(DEVICE_META).map(([type, m]) => `
            <button class="palette-item" data-add-type="${type}">
              <span style="font-size:1.3rem;">${m.ico}</span>
              <div>
                <div class="fw-bold text-sm">${type}</div>
                <div class="text-muted" style="font-size:0.74rem;">${m.needsIp ? "Có địa chỉ IP" : "Tầng L1/L2 (Không cần IP)"}</div>
              </div>
            </button>
          `).join("")}
          <hr style="border:none;border-top:1px solid var(--border);margin:14px 0;"/>
          <div class="text-sm text-muted">
            <strong>Mẹo thao tác:</strong><br/>
            • Kéo thiết bị để di chuyển<br/>
            • Bật <em>Chế độ nối dây</em> rồi bấm 2 thiết bị để nối cáp<br/>
            • Bấm vào dây nối để xóa dây
          </div>
        </div>

        <!-- Center SVG Canvas -->
        <div class="topo-canvas-wrap">
          <div class="flex items-center justify-between" style="padding:10px 14px;border-bottom:1px solid var(--border);background:var(--bg-subtle);">
            <span class="text-sm fw-bold" id="topoCanvasMeta">0 thiết bị · 0 liên kết</span>
            <span class="badge badge-neutral" id="topoModeBadge">Chế độ: Di chuyển & Chọn</span>
          </div>
          <svg id="topoSvg" class="topo-svg" viewBox="0 0 800 500" aria-label="Canvas vẽ sơ đồ tô pô mạng"></svg>
        </div>

        <!-- Right Inspector -->
        <div class="card topo-inspector">
          <h3 class="card-title mb-3">🔍 Thuộc tính thiết bị</h3>
          <div id="topoInspectorBody">
            <div class="state-box" style="padding:20px 12px;">
              <div class="state-ico">🖱️</div>
              <div class="text-sm">Chọn một thiết bị trên sơ đồ để chỉnh sửa Tên, địa chỉ IP và MAC.</div>
            </div>
          </div>
        </div>
      </div>
    `;

    const svg = document.getElementById("topoSvg");
    const nameInput = document.getElementById("topoNameInput");
    const protoSelect = document.getElementById("topoProtoSelect");
    const loadSelect = document.getElementById("topoLoadSelect");
    const linkBtn = document.getElementById("topoLinkModeBtn");
    const modeBadge = document.getElementById("topoModeBadge");
    const validationBox = document.getElementById("topoValidationBox");

    function renderCanvas() {
      document.getElementById("topoCanvasMeta").textContent = `${nodes.length} thiết bị · ${links.length} liên kết`;

      const linkEls = links.map((lk, idx) => {
        const a = nodes.find((n) => n.id === lk.from);
        const b = nodes.find((n) => n.id === lk.to);
        if (!a || !b) return "";
        return `
          <g class="topo-link" data-link-idx="${idx}" style="cursor:pointer;">
            <line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="transparent" stroke-width="14"/>
            <line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="#64748b" stroke-width="3" stroke-linecap="round"/>
          </g>
        `;
      }).join("");

      const nodeEls = nodes.map((n) => {
        const meta = DEVICE_META[n.type] || DEVICE_META.PC;
        const isSel = n.id === selectedNodeId;
        const isLinkSrc = n.id === linkSourceId;
        const stroke = isLinkSrc ? "#ef4444" : isSel ? "#2563eb" : meta.color;
        const sw = isSel || isLinkSrc ? 3 : 1.8;
        const hasIpIssue = meta.needsIp && !n.ip;

        return `
          <g class="topo-node" data-node-id="${n.id}" transform="translate(${n.x}, ${n.y})" style="cursor:${linkMode ? "crosshair" : "grab"};">
            <rect x="-48" y="-32" width="96" height="68" rx="12" fill="var(--bg-elevated)" stroke="${stroke}" stroke-width="${sw}"/>
            ${hasIpIssue ? `<circle cx="38" cy="-24" r="7" fill="#ef4444"/><text x="38" y="-20.5" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">!</text>` : ""}
            <text x="0" y="-4" text-anchor="middle" font-size="22">${meta.ico}</text>
            <text x="0" y="15" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text)">${window.NetWizUI.escapeHtml(n.name)}</text>
            <text x="0" y="28" text-anchor="middle" font-size="9" font-family="monospace" fill="var(--primary)">${window.NetWizUI.escapeHtml(n.ip || (meta.needsIp ? "Chưa có IP" : n.type))}</text>
          </g>
        `;
      }).join("");

      svg.innerHTML = linkEls + nodeEls;

      // Bind link delete
      svg.querySelectorAll(".topo-link").forEach((el) => {
        el.addEventListener("click", (e) => {
          e.stopPropagation();
          const idx = Number(el.dataset.linkIdx);
          links.splice(idx, 1);
          renderCanvas();
          window.NetWizUI.toast("Đã xóa đường nối cáp.", "info");
        });
      });

      // Bind node click & drag
      svg.querySelectorAll(".topo-node").forEach((el) => {
        el.addEventListener("pointerdown", (e) => {
          e.stopPropagation();
          const id = el.dataset.nodeId;
          if (linkMode) {
            if (!linkSourceId) {
              linkSourceId = id;
              renderCanvas();
            } else if (linkSourceId === id) {
              linkSourceId = null;
              renderCanvas();
            } else {
              const exists = links.some((l) => (l.from === linkSourceId && l.to === id) || (l.from === id && l.to === linkSourceId));
              if (!exists) {
                links.push({ from: linkSourceId, to: id });
                window.NetWizUI.toast("Đã nối cáp thành công!", "success");
              }
              linkSourceId = null;
              renderCanvas();
            }
            return;
          }

          selectedNodeId = id;
          renderInspector();
          const pt = getSvgPoint(e);
          const node = nodes.find((n) => n.id === id);
          if (node) {
            dragging = { id, dx: node.x - pt.x, dy: node.y - pt.y };
          }
          renderCanvas();
        });
      });
    }

    function getSvgPoint(e) {
      const rect = svg.getBoundingClientRect();
      return {
        x: ((e.clientX - rect.left) / rect.width) * 800,
        y: ((e.clientY - rect.top) / rect.height) * 500
      };
    }

    svg.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const pt = getSvgPoint(e);
      const node = nodes.find((n) => n.id === dragging.id);
      if (node) {
        node.x = Math.max(55, Math.min(745, Math.round(pt.x + dragging.dx)));
        node.y = Math.max(40, Math.min(455, Math.round(pt.y + dragging.dy)));
        renderCanvas();
      }
    });

    window.addEventListener("pointerup", () => { dragging = null; });

    function renderInspector() {
      const box = document.getElementById("topoInspectorBody");
      const node = nodes.find((n) => n.id === selectedNodeId);
      if (!node) {
        box.innerHTML = `<div class="state-box" style="padding:20px 12px;"><div class="state-ico">🖱️</div><div class="text-sm">Chọn một thiết bị trên sơ đồ để cấu hình.</div></div>`;
        return;
      }
      const meta = DEVICE_META[node.type] || DEVICE_META.PC;
      box.innerHTML = `
        <div class="form-group">
          <label class="form-label">Loại thiết bị</label>
          <input class="form-control" value="${node.type}" disabled />
        </div>
        <div class="form-group">
          <label class="form-label" for="inspName">Tên thiết bị</label>
          <input id="inspName" class="form-control" value="${window.NetWizUI.escapeHtml(node.name)}" />
        </div>
        <div class="form-group">
          <label class="form-label" for="inspIp">Địa chỉ IPv4 ${meta.needsIp ? "*" : "(tùy chọn)"}</label>
          <input id="inspIp" class="form-control mono" placeholder="VD: 192.168.1.10" value="${window.NetWizUI.escapeHtml(node.ip || "")}" />
        </div>
        <div class="form-group">
          <label class="form-label" for="inspMac">Địa chỉ MAC</label>
          <input id="inspMac" class="form-control mono" value="${window.NetWizUI.escapeHtml(node.mac || "")}" />
        </div>
        <div class="flex gap-2">
          <button class="btn btn-primary btn-sm" id="inspApplyBtn" style="flex:1;">Cập nhật</button>
          <button class="btn btn-danger btn-sm" id="inspDeleteBtn">Xóa</button>
        </div>
      `;

      document.getElementById("inspApplyBtn").addEventListener("click", () => {
        node.name = document.getElementById("inspName").value.trim() || node.name;
        node.ip = document.getElementById("inspIp").value.trim();
        node.mac = document.getElementById("inspMac").value.trim();
        renderCanvas();
        window.NetWizUI.toast(`Đã cập nhật ${node.name}`, "success");
      });

      document.getElementById("inspDeleteBtn").addEventListener("click", () => {
        nodes = nodes.filter((n) => n.id !== node.id);
        links = links.filter((l) => l.from !== node.id && l.to !== node.id);
        selectedNodeId = null;
        renderInspector();
        renderCanvas();
        window.NetWizUI.toast("Đã xóa thiết bị khỏi sơ đồ.", "warning");
      });
    }

    function validateTopology() {
      const issues = [];
      if (nodes.length < 2) issues.push("Sơ đồ cần tối thiểu 2 thiết bị để kiểm tra kết nối.");
      const ipRegex = /^(\d{1,3}\.){3}\d{1,3}$/;
      const seenIps = new Set();

      nodes.forEach((n) => {
        const meta = DEVICE_META[n.type] || DEVICE_META.PC;
        const connected = links.some((l) => l.from === n.id || l.to === n.id);
        if (!connected) issues.push(`⚠️ Thiết bị <strong>${n.name}</strong> đang bị cô lập (chưa nối cáp tới thiết bị nào).`);
        if (meta.needsIp) {
          if (!n.ip) {
            issues.push(`❌ Thiết bị <strong>${n.name} (${n.type})</strong> chưa được cấu hình địa chỉ IP.`);
          } else if (!ipRegex.test(n.ip)) {
            issues.push(`❌ Thiết bị <strong>${n.name}</strong> có địa chỉ IP không hợp lệ: <code>${n.ip}</code>.`);
          } else if (seenIps.has(n.ip)) {
            issues.push(`❌ Trùng địa chỉ IP <code>${n.ip}</code> trên thiết bị <strong>${n.name}</strong>!`);
          } else {
            seenIps.add(n.ip);
          }
        }
      });

      const hasHub = nodes.some((n) => n.type === "Hub");
      if (hasHub) issues.push("💡 Gợi ý tối ưu: Sơ đồ đang dùng Hub (Tầng 1) dễ gây xung đột miền đụng độ; nên cân nhắc thay bằng Switch (Tầng 2).");

      validationBox.style.display = "block";
      if (issues.length === 0) {
        validationBox.innerHTML = `<div class="alert alert-success">✅ <strong>Sơ đồ hợp lệ!</strong> Tất cả ${nodes.length} thiết bị đều đã kết nối liên thông, cấu hình IP chuẩn và không bị trùng lặp.</div>`;
      } else {
        validationBox.innerHTML = `<div class="alert alert-warning"><strong>Kết quả kiểm tra sơ đồ (${issues.length} lưu ý):</strong><ul style="margin:8px 0 0 18px;">${issues.map((i) => `<li>${i}</li>`).join("")}</ul></div>`;
      }
    }

    async function loadTopologies(selectId = null) {
      topologies = await window.NetWizAPI.getAll("topologies");
      loadSelect.innerHTML = `<option value="">-- Tạo mới / Chọn sơ đồ mẫu --</option>` +
        topologies.map((t) => `<option value="${t.id}">${t.isTemplate ? "⭐ [Mẫu] " : ""}${window.NetWizUI.escapeHtml(t.name)} (${t.status === "draft" ? "Nháp" : "Đã lưu"})</option>`).join("");

      const target = selectId ? topologies.find((t) => String(t.id) === String(selectId)) : topologies[0];
      if (target) {
        loadSelect.value = target.id;
        applyTopology(target);
      }
    }

    function applyTopology(t) {
      currentTopoId = t.id;
      nameInput.value = t.name;
      protoSelect.value = t.protocol || "HTTP";
      nodes = JSON.parse(JSON.stringify(t.nodes || []));
      links = JSON.parse(JSON.stringify(t.links || []));
      selectedNodeId = null;
      validationBox.style.display = "none";
      renderInspector();
      renderCanvas();
    }

    async function saveTopology(status) {
      const name = nameInput.value.trim();
      if (!name) {
        window.NetWizUI.toast("Vui lòng nhập tên sơ đồ tô pô!", "warning");
        nameInput.focus();
        return;
      }
      const user = window.NetWizUI.getCurrentUser();
      const payload = {
        name,
        chapterId: 5,
        authorId: user.id,
        isTemplate: isTeacher,
        protocol: protoSelect.value,
        status,
        description: `Sơ đồ gồm ${nodes.length} thiết bị và ${links.length} liên kết.`,
        nodes,
        links
      };
      if (currentTopoId && topologies.some((t) => t.id === currentTopoId && (isTeacher || !t.isTemplate))) {
        await window.NetWizAPI.update("topologies", currentTopoId, payload);
        window.NetWizUI.toast(`Đã cập nhật "${name}" (${status === "draft" ? "Lưu nháp" : "Đã lưu"})`, "success");
        await loadTopologies(currentTopoId);
      } else {
        const created = await window.NetWizAPI.create("topologies", payload);
        window.NetWizUI.toast(`Đã tạo mới "${name}" thành công!`, "success");
        await loadTopologies(created.id);
      }
    }

    // Palette add buttons
    root.querySelectorAll("[data-add-type]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const type = btn.dataset.addType;
        const meta = DEVICE_META[type];
        const count = nodes.filter((n) => n.type === type).length + 1;
        const id = "n" + Date.now() + Math.floor(Math.random() * 100);
        const newNode = {
          id,
          type,
          name: `${type}-${count}`,
          ip: meta.needsIp ? (type === "PC" ? `192.168.1.${10 + count}` : meta.defaultIp) : "",
          mac: `AA:BB:CC:00:00:${String(nodes.length + 1).padStart(2, "0")}`,
          x: 120 + ((nodes.length * 95) % 560),
          y: 120 + ((nodes.length * 75) % 280)
        };
        nodes.push(newNode);
        selectedNodeId = id;
        renderInspector();
        renderCanvas();
        window.NetWizUI.toast(`Đã thêm ${newNode.name} lên canvas`, "info");
      });
    });

    linkBtn.addEventListener("click", () => {
      linkMode = !linkMode;
      linkSourceId = null;
      linkBtn.textContent = `🔗 Chế độ nối dây: ${linkMode ? "BẬT" : "TẮT"}`;
      linkBtn.className = linkMode ? "btn btn-warning btn-sm" : "btn btn-secondary btn-sm";
      modeBadge.textContent = linkMode ? "Chế độ: Bấm 2 thiết bị để nối dây" : "Chế độ: Di chuyển & Chọn";
      renderCanvas();
    });

    loadSelect.addEventListener("change", (e) => {
      const t = topologies.find((x) => String(x.id) === e.target.value);
      if (t) applyTopology(t);
    });

    document.getElementById("topoCheckBtn").addEventListener("click", validateTopology);
    document.getElementById("topoDraftBtn").addEventListener("click", () => saveTopology("draft"));
    document.getElementById("topoSaveBtn").addEventListener("click", () => saveTopology("saved"));
    document.getElementById("topoClearBtn").addEventListener("click", () => {
      currentTopoId = null;
      nodes = [];
      links = [];
      selectedNodeId = null;
      nameInput.value = "Sơ đồ mới";
      validationBox.style.display = "none";
      renderInspector();
      renderCanvas();
    });

    loadTopologies();
  }

  window.NetWizTopology = { initTopologyEditor };
})();
