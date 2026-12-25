(function () {
  const DEVICE_META = {
    PC: { ico: "monitor", color: "#3b82f6", needsIp: true, defaultIp: "192.168.1." },
    Switch: { ico: "network", color: "#f59e0b", needsIp: false, defaultIp: "" },
    Router: { ico: "router", color: "#10b981", needsIp: true, defaultIp: "192.168.1.1" },
    Hub: { ico: "cpu", color: "#ef4444", needsIp: false, defaultIp: "" },
    Server: { ico: "server", color: "#8b5cf6", needsIp: true, defaultIp: "10.0.0.100" }
  };

  function svgIconPath(type) {
    if (type === "PC") return '<rect x="-12" y="-22" width="24" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><line x1="-6" y1="-2" x2="6" y2="-2" stroke="currentColor" stroke-width="2"/><line x1="0" y1="-6" x2="0" y2="-2" stroke="currentColor" stroke-width="2"/>';
    if (type === "Switch") return '<rect x="-13" y="-17" width="26" height="11" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="-7" cy="-11.5" r="1.5" fill="currentColor"/><circle cx="-2" cy="-11.5" r="1.5" fill="currentColor"/><circle cx="3" cy="-11.5" r="1.5" fill="currentColor"/><circle cx="8" cy="-11.5" r="1.5" fill="currentColor"/>';
    if (type === "Router") return '<circle cx="0" cy="-12" r="10" fill="none" stroke="currentColor" stroke-width="2"/><path d="M-5 -12h10M0 -17v10" stroke="currentColor" stroke-width="2"/>';
    if (type === "Hub") return '<polygon points="0,-22 11,-12 0,-2 -11,-12" fill="none" stroke="currentColor" stroke-width="2"/>';
    return '<rect x="-10" y="-23" width="20" height="20" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><line x1="-6" y1="-17" x2="6" y2="-17" stroke="currentColor" stroke-width="2"/><line x1="-6" y1="-12" x2="6" y2="-12" stroke="currentColor" stroke-width="2"/><line x1="-6" y1="-7" x2="6" y2="-7" stroke="currentColor" stroke-width="2"/>';
  }

  function initTopologyEditor(containerId, options = {}) {
    const root = document.getElementById(containerId);
    if (!root) return;

    const isTeacher = !!options.isTeacher;
    const I = window.NetWizUI.icon;
    let topologies = [];
    let currentTopoId = null;
    let nodes = [];
    let links = [];
    let selectedNodeId = null;
    let linkMode = false;
    let linkSourceId = null;
    let dragging = null;

    root.innerHTML = `
      <div class="net-world-shell">
        <div class="toolbar justify-between mb-3">
          <div class="flex flex-wrap items-center gap-2">
            <select id="topoLoadSelect" class="form-select" style="width:auto;min-width:220px;"></select>
            <input id="topoNameInput" class="form-control" style="width:230px;" placeholder="Tên sơ đồ tô pô..." />
            <select id="topoProtoSelect" class="form-select" style="width:auto;">
              <option value="HTTP">Giao thức: HTTP</option>
              <option value="HTTPS">Giao thức: HTTPS</option>
              <option value="DNS">Giao thức: DNS</option>
              <option value="ICMP">Giao thức: ICMP</option>
            </select>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <button type="button" class="btn btn-outline btn-sm" id="topoAiToggleBtn">${I("sparkles", "svg-ico-sm")} AI-2: Gợi ý tô pô</button>
            <button type="button" class="btn btn-secondary btn-sm" id="topoLinkModeBtn">${I("link", "svg-ico-sm")} Nối dây: TẮT</button>
            <button type="button" class="btn btn-outline btn-sm" id="topoCheckBtn">${I("check", "svg-ico-sm")} Kiểm tra lỗi</button>
            <button type="button" class="btn btn-secondary btn-sm" id="topoDraftBtn">Lưu nháp</button>
            <button type="button" class="btn btn-primary btn-sm" id="topoSaveBtn">${isTeacher ? "Lưu tô pô mẫu" : "Lưu sơ đồ"}</button>
            <button type="button" class="btn btn-secondary btn-sm" id="topoArchiveBtn" title="Lưu trữ sơ đồ">${I("archive", "svg-ico-sm")} Lưu trữ</button>
            <button type="button" class="btn btn-danger btn-sm" id="topoClearBtn" title="Xóa trắng canvas">${I("trash", "svg-ico-sm")}</button>
          </div>
        </div>

        <section class="card mb-3" id="topoAiPanel" style="display:none;">
          <div class="card-header">
            <h3 class="card-title">${I("sparkles", "svg-ico-sm")} AI-2 Topology Advisor — Tư vấn thiết kế tô pô mạng</h3>
            <button type="button" class="btn btn-secondary btn-sm" id="topoAiCloseBtn">Đóng</button>
          </div>
          <p class="text-sm text-muted mb-3">Nhập quy mô mạng cần triển khai. AI-2 sẽ đề xuất sơ đồ thiết bị, chia subnet hợp lý và giải thích lý do chọn từng tầng OSI trước khi bạn quyết định áp dụng lên canvas.</p>
          <form id="topoAiForm" novalidate>
            <div class="grid-4 mb-3">
              <div class="form-group" style="margin-bottom:0;">
                <label class="form-label" for="aiPcCount">Số lượng PC (1–48)</label>
                <input id="aiPcCount" type="number" min="1" max="48" value="8" class="form-control mono" required />
              </div>
              <div class="form-group" style="margin-bottom:0;">
                <label class="form-label" for="aiSrvCount">Số lượng Server (0–5)</label>
                <input id="aiSrvCount" type="number" min="0" max="5" value="1" class="form-control mono" required />
              </div>
              <div class="form-group" style="margin-bottom:0;">
                <label class="form-label" for="aiDeptCount">Số phòng ban / Subnet (1–4)</label>
                <input id="aiDeptCount" type="number" min="1" max="4" value="1" class="form-control mono" required />
              </div>
              <div class="form-group flex items-end" style="margin-bottom:0;">
                <label class="flex items-center gap-2 text-sm" style="cursor:pointer;padding:10px 0;">
                  <input id="aiNeedInternet" type="checkbox" checked />
                  <span>Cần kết nối Internet</span>
                </label>
              </div>
            </div>
            <div class="flex flex-wrap gap-2">
              <button type="submit" class="btn btn-primary btn-sm" id="topoAiRunBtn">${I("sparkles", "svg-ico-sm")} Phân tích &amp; Gợi ý tô pô</button>
              <button type="button" class="btn btn-secondary btn-sm" id="topoAiManualTopBtn">Dùng thủ công</button>
            </div>
          </form>
          <div id="topoAiOutput" class="mt-3" style="display:none;"></div>
        </section>

        <div class="card mb-3" style="padding:12px 14px;">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex flex-wrap items-center gap-2">
              <span class="fw-bold text-sm" style="display:inline-flex;align-items:center;gap:6px;">${I("activity", "svg-ico-sm")} Chạy gói tin trên sơ đồ:</span>
              <select id="topoSrcSelect" class="form-select" style="width:auto;min-width:155px;" aria-label="Thiết bị nguồn"></select>
              <span class="text-muted fw-bold">→</span>
              <select id="topoDstSelect" class="form-select" style="width:auto;min-width:155px;" aria-label="Thiết bị đích"></select>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <button type="button" class="btn btn-success btn-sm" id="topoRunSimBtn">${I("play", "svg-ico-sm")} Chạy gói tin</button>
              <button type="button" class="btn btn-secondary btn-sm" id="topoStopSimBtn" style="display:none;">Dừng</button>
            </div>
          </div>
          <div id="topoSimBox" class="mt-2" style="display:none;"></div>
        </div>

        <div id="topoValidationBox" style="display:none;"></div>

        <div class="topo-workspace">
          <div class="card">
            <h3 class="card-title mb-2">${I("cpu", "svg-ico-sm")} Thiết bị mạng</h3>
            <p class="text-sm text-muted mb-3">Bấm thiết bị để thêm vào canvas, sau đó kéo thả sắp xếp.</p>
            ${Object.entries(DEVICE_META).map(([type, m]) => `
              <button type="button" class="palette-item" data-add-type="${type}">
                <span class="icon-tile" style="width:34px;height:34px;color:${m.color};border-color:${m.color};background:transparent;">${I(m.ico, "svg-ico-sm")}</span>
                <div>
                  <div class="fw-bold text-sm">${type}</div>
                  <div class="text-muted" style="font-size:0.72rem;">${m.needsIp ? "Cấu hình IPv4" : "Tầng L1/L2"}</div>
                </div>
              </button>
            `).join("")}
            <div class="text-sm text-muted mt-3" style="border-top:1px solid var(--border);padding-top:10px;">
              Bật <strong>Nối dây</strong> rồi bấm 2 thiết bị để nối cáp. Bấm trực tiếp vào dây để xóa.
            </div>
          </div>

          <div class="topo-canvas-wrap">
            <div class="flex items-center justify-between flex-wrap gap-2" style="padding:10px 14px;border-bottom:1px solid rgba(148,163,184,0.16);background:rgba(255,255,255,0.04);">
              <span class="text-sm fw-bold mono" style="color:#e2e8f0;" id="topoCanvasMeta">0 thiết bị · 0 liên kết</span>
              <div class="flex items-center gap-2">
                <span class="lab-step-pill" id="topoModeBadge">Chế độ: Di chuyển &amp; Chọn</span>
                <button type="button" class="btn btn-outline btn-sm" id="topo3dToggleBtn">${I("box", "svg-ico-sm")} Xem 3D</button>
              </div>
            </div>
            <svg id="topoSvg" class="topo-svg" viewBox="0 0 800 500" aria-label="Canvas vẽ sơ đồ tô pô mạng"></svg>
            <div id="topo3dWrap" style="display:none;position:relative;width:100%;height:500px;background:radial-gradient(circle at 50% 18%, #162646 0%, #0b1120 75%);overflow:hidden;cursor:grab;">
              <div id="topo3dLabels" style="position:absolute;inset:0;pointer-events:none;overflow:hidden;"></div>
              <div style="position:absolute;bottom:10px;left:12px;font-size:0.74rem;color:#94a3b8;background:rgba(15,23,42,0.82);padding:4px 10px;border-radius:999px;pointer-events:none;">Kéo chuột xoay 360° · Cuộn để thu phóng · Bấm Chạy gói tin để xem trực tiếp</div>
            </div>
          </div>

          <div class="card topo-inspector">
            <h3 class="card-title mb-3">${I("settings", "svg-ico-sm")} Thuộc tính</h3>
            <div id="topoInspectorBody">
              <div class="state-box" style="padding:20px 12px;">
                <div class="text-sm">Chọn một thiết bị trên sơ đồ để chỉnh sửa Tên, IPv4 và MAC.</div>
              </div>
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
    const aiPanel = document.getElementById("topoAiPanel");
    const aiOutput = document.getElementById("topoAiOutput");
    const srcSelect = document.getElementById("topoSrcSelect");
    const dstSelect = document.getElementById("topoDstSelect");
    const runSimBtn = document.getElementById("topoRunSimBtn");
    const stopSimBtn = document.getElementById("topoStopSimBtn");
    const simBox = document.getElementById("topoSimBox");
    const topo3dWrap = document.getElementById("topo3dWrap");
    const topo3dLabels = document.getElementById("topo3dLabels");
    const topo3dToggleBtn = document.getElementById("topo3dToggleBtn");
    let is3dMode = false;
    let t3d = null;
    let lastAiProposal = null;
    let simState = {
      running: false,
      rafId: null,
      activeNodeId: null,
      errorNodeId: null,
      okLinkKeys: new Set(),
      failLinkKey: null,
      packetPos: null,
      packetLabel: "",
      packetColor: "#38bdf8"
    };

    function linkKey(a, b) {
      return [String(a), String(b)].sort().join("::");
    }

    function isValidIpv4(ip) {
      if (!ip) return false;
      const parts = ip.trim().split(".");
      if (parts.length !== 4) return false;
      return parts.every((p) => /^\d+$/.test(p) && Number(p) >= 0 && Number(p) <= 255);
    }

    function getSubnet24(ip) {
      return ip.trim().split(".").slice(0, 3).join(".");
    }

    function to3dPos(x, y) {
      return { x: (x - 400) / 42, z: (y - 250) / 42 };
    }

    function ensure3dScene() {
      if (t3d) return true;
      if (!window.THREE) {
        window.NetWizUI.toast("Thư viện 3D chưa sẵn sàng, tiếp tục dùng chế độ 2D.", "warning");
        return false;
      }
      const THREE = window.THREE;
      const w = topo3dWrap.clientWidth || 720;
      const h = topo3dWrap.clientHeight || 500;
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 120);
      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(w, h);
      renderer.domElement.style.display = "block";
      topo3dWrap.insertBefore(renderer.domElement, topo3dLabels);

      scene.add(new THREE.AmbientLight(0xcbd5e1, 0.9));
      const dirLight = new THREE.DirectionalLight(0xffffff, 0.95);
      dirLight.position.set(8, 16, 10);
      scene.add(dirLight);
      const rimLight = new THREE.PointLight(0x38bdf8, 0.7, 40);
      rimLight.position.set(-8, 8, -8);
      scene.add(rimLight);

      const grid = new THREE.GridHelper(24, 24, 0x38bdf8, 0x1e293b);
      grid.position.y = -0.02;
      scene.add(grid);

      const dynamicGroup = new THREE.Group();
      scene.add(dynamicGroup);

      const pktGroup = new THREE.Group();
      const pktCore = new THREE.Mesh(
        new THREE.SphereGeometry(0.32, 18, 18),
        new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x38bdf8, emissiveIntensity: 0.75, roughness: 0.2 })
      );
      const pktHalo = new THREE.Mesh(
        new THREE.RingGeometry(0.42, 0.56, 24),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide, transparent: true, opacity: 0.75 })
      );
      pktHalo.rotation.x = -Math.PI / 2;
      pktGroup.add(pktCore, pktHalo);
      pktGroup.visible = false;
      scene.add(pktGroup);

      const cam = { theta: 0.45, phi: 0.92, radius: 15.5, drag: false, lx: 0, ly: 0 };

      function updateCamera() {
        camera.position.set(
          cam.radius * Math.sin(cam.phi) * Math.sin(cam.theta),
          cam.radius * Math.cos(cam.phi),
          cam.radius * Math.sin(cam.phi) * Math.cos(cam.theta)
        );
        camera.lookAt(0, 0.3, 0);
      }

      function render3dFrame() {
        if (!t3d || !is3dMode) return;
        updateCamera();
        renderer.render(scene, camera);
        const rw = renderer.domElement.clientWidth || 720;
        const rh = renderer.domElement.clientHeight || 500;
        const proj = new THREE.Vector3();
        const labelHtml = [];
        nodes.forEach((n) => {
          const p = to3dPos(n.x, n.y);
          const yTop = n.type === "Server" ? 1.85 : n.type === "PC" ? 1.45 : 1.1;
          proj.set(p.x, yTop, p.z).project(camera);
          if (proj.z > 1) return;
          const sx = (proj.x * 0.5 + 0.5) * rw;
          const sy = (-proj.y * 0.5 + 0.5) * rh;
          const isErr = simState.errorNodeId === n.id;
          const isAct = simState.activeNodeId === n.id;
          const border = isErr ? "#ef4444" : isAct ? "#10b981" : "rgba(148,163,184,0.35)";
          labelHtml.push(
            `<div style="position:absolute;left:${sx.toFixed(1)}px;top:${sy.toFixed(1)}px;transform:translate(-50%,-100%);background:rgba(15,23,42,0.88);border:1px solid ${border};border-radius:8px;padding:3px 7px;text-align:center;white-space:nowrap;">` +
            `${isErr ? `<span style="display:inline-block;background:#ef4444;color:#fff;font-size:9px;font-weight:800;padding:0 5px;border-radius:4px;margin-right:4px;">LỖI</span>` : ""}` +
            `<span style="color:#f8fafc;font-size:11px;font-weight:700;">${window.NetWizUI.escapeHtml(n.name)}</span>` +
            `${n.ip ? `<div style="color:#94a3b8;font-size:9px;font-family:monospace;">${window.NetWizUI.escapeHtml(n.ip)}</div>` : ""}` +
            `</div>`
          );
        });
        if (simState.packetPos && pktGroup.visible) {
          const pp = to3dPos(simState.packetPos.x, simState.packetPos.y);
          proj.set(pp.x, 1.35, pp.z).project(camera);
          if (proj.z <= 1) {
            const sx = (proj.x * 0.5 + 0.5) * rw;
            const sy = (-proj.y * 0.5 + 0.5) * rh;
            labelHtml.push(
              `<div style="position:absolute;left:${sx.toFixed(1)}px;top:${sy.toFixed(1)}px;transform:translate(-50%,-100%);background:${simState.packetColor};color:#0f172a;font-size:10px;font-weight:800;font-family:monospace;padding:2px 8px;border-radius:999px;">${window.NetWizUI.escapeHtml(simState.packetLabel)}</div>`
            );
          }
        }
        topo3dLabels.innerHTML = labelHtml.join("");
      }

      renderer.domElement.addEventListener("pointerdown", (e) => {
        cam.drag = true;
        cam.lx = e.clientX;
        cam.ly = e.clientY;
        topo3dWrap.style.cursor = "grabbing";
      });
      window.addEventListener("pointermove", (e) => {
        if (!cam.drag || !is3dMode) return;
        cam.theta -= (e.clientX - cam.lx) * 0.008;
        cam.phi = Math.max(0.25, Math.min(1.42, cam.phi - (e.clientY - cam.ly) * 0.008));
        cam.lx = e.clientX;
        cam.ly = e.clientY;
        render3dFrame();
      });
      window.addEventListener("pointerup", () => {
        if (cam.drag) {
          cam.drag = false;
          topo3dWrap.style.cursor = "grab";
        }
      });
      renderer.domElement.addEventListener("wheel", (e) => {
        if (!is3dMode) return;
        e.preventDefault();
        cam.radius = Math.max(7, Math.min(24, cam.radius + e.deltaY * 0.01));
        render3dFrame();
      }, { passive: false });

      if (window.ResizeObserver) {
        new ResizeObserver(() => {
          if (!is3dMode) return;
          const nw = topo3dWrap.clientWidth || 720;
          const nh = topo3dWrap.clientHeight || 500;
          camera.aspect = nw / nh;
          camera.updateProjectionMatrix();
          renderer.setSize(nw, nh);
          render3dFrame();
        }).observe(topo3dWrap);
      }

      t3d = { THREE, scene, camera, renderer, dynamicGroup, pktGroup, pktCore, pktHalo, render3dFrame };
      return true;
    }

    function buildDeviceMesh3d(THREE, node) {
      const meta = DEVICE_META[node.type] || DEVICE_META.PC;
      const g = new THREE.Group();
      const baseColor = new THREE.Color(meta.color);
      const isErr = simState.errorNodeId === node.id;
      const isAct = simState.activeNodeId === node.id;
      const bodyMat = new THREE.MeshStandardMaterial({
        color: isErr ? 0x7f1d1d : 0x1e293b,
        emissive: isErr ? 0xef4444 : isAct ? 0x10b981 : baseColor,
        emissiveIntensity: isErr ? 0.45 : isAct ? 0.35 : 0.14,
        roughness: 0.35,
        metalness: 0.25
      });
      const accentMat = new THREE.MeshStandardMaterial({
        color: isErr ? 0xef4444 : baseColor,
        emissive: isErr ? 0xef4444 : baseColor,
        emissiveIntensity: 0.55,
        roughness: 0.25
      });

      if (node.type === "PC") {
        const screen = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.72, 0.1), bodyMat);
        screen.position.y = 0.76;
        const glow = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.58, 0.12), accentMat);
        glow.position.y = 0.76;
        const stand = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.35, 0.14), bodyMat);
        stand.position.y = 0.25;
        const base = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.08, 0.45), bodyMat);
        base.position.y = 0.06;
        g.add(screen, glow, stand, base);
      } else if (node.type === "Switch") {
        const box = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.36, 0.85), bodyMat);
        box.position.y = 0.22;
        const strip = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.08, 0.88), accentMat);
        strip.position.y = 0.24;
        g.add(box, strip);
      } else if (node.type === "Router") {
        const puck = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.68, 0.34, 24), bodyMat);
        puck.position.y = 0.2;
        const topRing = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.36, 24), accentMat);
        topRing.position.y = 0.2;
        const ant1 = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.55, 8), accentMat);
        ant1.position.set(-0.32, 0.62, -0.2);
        const ant2 = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.55, 8), accentMat);
        ant2.position.set(0.32, 0.62, -0.2);
        g.add(puck, topRing, ant1, ant2);
      } else if (node.type === "Hub") {
        const oct = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 0.34, 6), bodyMat);
        oct.position.y = 0.2;
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.38, 6), accentMat);
        cap.position.y = 0.2;
        g.add(oct, cap);
      } else {
        const tower = new THREE.Mesh(new THREE.BoxGeometry(0.85, 1.45, 0.9), bodyMat);
        tower.position.y = 0.75;
        const led1 = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.08, 0.93), accentMat);
        led1.position.y = 1.15;
        const led2 = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.08, 0.93), accentMat);
        led2.position.y = 0.85;
        g.add(tower, led1, led2);
      }

      const ringColor = isErr ? 0xef4444 : isAct ? 0x10b981 : (node.id === selectedNodeId ? 0x38bdf8 : baseColor);
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(0.75, 0.9, 28),
        new THREE.MeshBasicMaterial({ color: ringColor, side: THREE.DoubleSide, transparent: true, opacity: isErr || isAct || node.id === selectedNodeId ? 0.95 : 0.45 })
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.02;
      g.add(ring);
      return g;
    }

    function sync3dPacketPos() {
      if (!t3d || !is3dMode) return;
      if (!simState.packetPos) {
        t3d.pktGroup.visible = false;
        return;
      }
      const p = to3dPos(simState.packetPos.x, simState.packetPos.y);
      t3d.pktGroup.visible = true;
      t3d.pktGroup.position.set(p.x, 0.68, p.z);
      const c = new t3d.THREE.Color(simState.packetColor || "#38bdf8");
      t3d.pktCore.material.color.copy(c);
      t3d.pktCore.material.emissive.copy(c);
      t3d.pktHalo.material.color.copy(c);
      t3d.render3dFrame();
    }

    function rebuild3dTopology() {
      if (!is3dMode || !t3d) return;
      const THREE = t3d.THREE;
      while (t3d.dynamicGroup.children.length) {
        t3d.dynamicGroup.remove(t3d.dynamicGroup.children[0]);
      }

      links.forEach((lk) => {
        const a = nodes.find((n) => n.id === lk.from);
        const b = nodes.find((n) => n.id === lk.to);
        if (!a || !b) return;
        const pa = to3dPos(a.x, a.y);
        const pb = to3dPos(b.x, b.y);
        const v1 = new THREE.Vector3(pa.x, 0.24, pa.z);
        const v2 = new THREE.Vector3(pb.x, 0.24, pb.z);
        const dist = v1.distanceTo(v2);
        if (dist < 0.05) return;
        const k = linkKey(lk.from, lk.to);
        const isFail = simState.failLinkKey === k;
        const isOk = simState.okLinkKeys.has(k);
        const color = isFail ? 0xef4444 : isOk ? 0x10b981 : 0x38bdf8;
        const tube = new THREE.Mesh(
          new THREE.CylinderGeometry(isFail || isOk ? 0.08 : 0.05, isFail || isOk ? 0.08 : 0.05, dist, 8),
          new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: isFail || isOk ? 0.65 : 0.25 })
        );
        tube.position.copy(v1).add(v2).multiplyScalar(0.5);
        tube.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), v2.clone().sub(v1).normalize());
        t3d.dynamicGroup.add(tube);
      });

      nodes.forEach((n) => {
        const p = to3dPos(n.x, n.y);
        const mesh = buildDeviceMesh3d(THREE, n);
        mesh.position.set(p.x, 0, p.z);
        t3d.dynamicGroup.add(mesh);
      });

      sync3dPacketPos();
      t3d.render3dFrame();
    }

    function set3dMode(enable) {
      if (enable && !ensure3dScene()) return;
      is3dMode = enable;
      svg.style.display = is3dMode ? "none" : "block";
      topo3dWrap.style.display = is3dMode ? "block" : "none";
      topo3dToggleBtn.innerHTML = is3dMode ? `${I("layers", "svg-ico-sm")} Về 2D` : `${I("box", "svg-ico-sm")} Xem 3D`;
      topo3dToggleBtn.className = is3dMode ? "btn btn-primary btn-sm" : "btn btn-outline btn-sm";
      modeBadge.textContent = is3dMode ? "Chế độ 3D: Xoay & Xem gói tin" : (linkMode ? "Chế độ: Bấm 2 thiết bị để nối" : "Chế độ: Di chuyển & Chọn");
      if (is3dMode) {
        const nw = topo3dWrap.clientWidth || 720;
        const nh = topo3dWrap.clientHeight || 500;
        t3d.camera.aspect = nw / nh;
        t3d.camera.updateProjectionMatrix();
        t3d.renderer.setSize(nw, nh);
        rebuild3dTopology();
      }
    }

    function findShortestPath(srcId, dstId) {
      if (srcId === dstId) return [srcId];
      const adj = new Map();
      nodes.forEach((n) => adj.set(n.id, []));
      links.forEach((lk) => {
        if (adj.has(lk.from) && adj.has(lk.to)) {
          adj.get(lk.from).push(lk.to);
          adj.get(lk.to).push(lk.from);
        }
      });
      const visited = new Set([srcId]);
      const queue = [[srcId]];
      while (queue.length) {
        const path = queue.shift();
        const cur = path[path.length - 1];
        for (const nxt of adj.get(cur) || []) {
          if (nxt === dstId) return [...path, nxt];
          if (!visited.has(nxt)) {
            visited.add(nxt);
            queue.push([...path, nxt]);
          }
        }
      }
      return null;
    }

    function refreshEndpointSelects() {
      const prevSrc = srcSelect.value;
      const prevDst = dstSelect.value;
      if (!nodes.length) {
        srcSelect.innerHTML = `<option value="">-- Chưa có thiết bị --</option>`;
        dstSelect.innerHTML = `<option value="">-- Chưa có thiết bị --</option>`;
        return;
      }
      const opts = nodes.map((n) => `<option value="${n.id}">${window.NetWizUI.escapeHtml(n.name)} (${n.type}${n.ip ? " · " + window.NetWizUI.escapeHtml(n.ip) : ""})</option>`).join("");
      srcSelect.innerHTML = opts;
      dstSelect.innerHTML = opts;
      const endpoints = nodes.filter((n) => n.type === "PC" || n.type === "Server");
      const defaultSrc = nodes.some((n) => n.id === prevSrc) ? prevSrc : (endpoints[0]?.id || nodes[0].id);
      const defaultDst = nodes.some((n) => n.id === prevDst && n.id !== defaultSrc)
        ? prevDst
        : (endpoints.slice().reverse().find((n) => n.id !== defaultSrc)?.id || nodes.find((n) => n.id !== defaultSrc)?.id || defaultSrc);
      srcSelect.value = defaultSrc;
      dstSelect.value = defaultDst;
    }

    function stopPacketSim(clearBox = false) {
      if (simState.rafId) cancelAnimationFrame(simState.rafId);
      simState = {
        running: false,
        rafId: null,
        activeNodeId: null,
        errorNodeId: null,
        okLinkKeys: new Set(),
        failLinkKey: null,
        packetPos: null,
        packetLabel: "",
        packetColor: "#38bdf8"
      };
      runSimBtn.disabled = false;
      stopSimBtn.style.display = "none";
      if (clearBox) {
        simBox.style.display = "none";
        simBox.innerHTML = "";
      }
    }

    function evaluateTopologyPacket(srcId, dstId) {
      const src = nodes.find((n) => n.id === srcId);
      const dst = nodes.find((n) => n.id === dstId);
      if (!src || !dst) {
        return { ok: false, path: [], failIndex: 0, failNodeId: null, reason: "Vui lòng thêm tối thiểu 2 thiết bị để chạy mô phỏng.", fixHint: "Bấm chọn PC, Switch, Router hoặc Server ở cột trái để thêm vào canvas.", warnings: [], hopLogs: [] };
      }
      if (src.id === dst.id) {
        return { ok: false, path: [src.id], failIndex: 0, failNodeId: src.id, reason: "Thiết bị nguồn và đích đang trùng nhau.", fixHint: "Hãy chọn 2 thiết bị khác nhau ở 2 ô Nguồn và Đích.", warnings: [], hopLogs: [] };
      }

      const ipOwners = new Map();
      nodes.forEach((n) => {
        if (n.ip && isValidIpv4(n.ip)) {
          const key = n.ip.trim();
          if (!ipOwners.has(key)) ipOwners.set(key, []);
          ipOwners.get(key).push(n.name);
        }
      });

      const srcMeta = DEVICE_META[src.type] || DEVICE_META.PC;
      if (srcMeta.needsIp) {
        if (!src.ip) {
          return { ok: false, path: [src.id], failIndex: 0, failNodeId: src.id, reason: `Thiết bị nguồn <strong>${window.NetWizUI.escapeHtml(src.name)}</strong> chưa được cấu hình địa chỉ IPv4.`, fixHint: `Chọn <strong>${window.NetWizUI.escapeHtml(src.name)}</strong> ở bảng Thuộc tính bên phải, nhập IPv4 hợp lệ (VD: <code>192.168.1.10</code>) rồi bấm Cập nhật.`, warnings: [], hopLogs: [] };
        }
        if (!isValidIpv4(src.ip)) {
          return { ok: false, path: [src.id], failIndex: 0, failNodeId: src.id, reason: `Địa chỉ IP trên <strong>${window.NetWizUI.escapeHtml(src.name)}</strong> không hợp lệ: <code>${window.NetWizUI.escapeHtml(src.ip)}</code>.`, fixHint: "Mỗi octet IPv4 phải là số nguyên từ 0 đến 255 (VD: <code>192.168.1.10</code>).", warnings: [], hopLogs: [] };
        }
        if ((ipOwners.get(src.ip.trim()) || []).length > 1) {
          return { ok: false, path: [src.id], failIndex: 0, failNodeId: src.id, reason: `Trùng địa chỉ IP <code>${window.NetWizUI.escapeHtml(src.ip)}</code> giữa các thiết bị: ${ipOwners.get(src.ip.trim()).map((x) => `<strong>${window.NetWizUI.escapeHtml(x)}</strong>`).join(", ")}.`, fixHint: "Đổi IP của một trong các thiết bị bị trùng để hết xung đột IP (IP Conflict).", warnings: [], hopLogs: [] };
        }
      }

      const path = findShortestPath(src.id, dst.id);
      if (!path) {
        return { ok: false, path: [src.id], failIndex: 0, failNodeId: src.id, reason: `Không tìm thấy đường nối cáp vật lý từ <strong>${window.NetWizUI.escapeHtml(src.name)}</strong> đến <strong>${window.NetWizUI.escapeHtml(dst.name)}</strong>.`, fixHint: "Bật nút <strong>Nối dây</strong> trên thanh công cụ rồi bấm lần lượt 2 thiết bị để nối cáp liên thông.", missingLink: true, warnings: [], hopLogs: [] };
      }

      const warnings = [];
      const hopLogs = [];
      const hasRouter = path.some((id) => (nodes.find((n) => n.id === id)?.type) === "Router");

      for (let i = 0; i < path.length; i++) {
        const cur = nodes.find((n) => n.id === path[i]);
        const meta = DEVICE_META[cur.type] || DEVICE_META.PC;
        if (meta.needsIp) {
          if (!cur.ip) {
            return { ok: false, path: path.slice(0, i + 1), failIndex: i, failNodeId: cur.id, reason: `Gói tin bị dừng tại <strong>${window.NetWizUI.escapeHtml(cur.name)}</strong> (${cur.type}) vì chưa có địa chỉ IPv4.`, fixHint: `Chọn <strong>${window.NetWizUI.escapeHtml(cur.name)}</strong>, nhập địa chỉ IPv4 hợp lệ rồi bấm Cập nhật và Chạy lại.`, warnings, hopLogs };
          }
          if (!isValidIpv4(cur.ip)) {
            return { ok: false, path: path.slice(0, i + 1), failIndex: i, failNodeId: cur.id, reason: `Gói tin bị dừng tại <strong>${window.NetWizUI.escapeHtml(cur.name)}</strong> vì IPv4 sai định dạng: <code>${window.NetWizUI.escapeHtml(cur.ip)}</code>.`, fixHint: `Sửa lại IPv4 của <strong>${window.NetWizUI.escapeHtml(cur.name)}</strong> thành 4 octet hợp lệ (0–255).`, warnings, hopLogs };
          }
          if ((ipOwners.get(cur.ip.trim()) || []).length > 1) {
            return { ok: false, path: path.slice(0, i + 1), failIndex: i, failNodeId: cur.id, reason: `Xung đột IP (IP Conflict) tại <strong>${window.NetWizUI.escapeHtml(cur.name)}</strong>: địa chỉ <code>${window.NetWizUI.escapeHtml(cur.ip)}</code> đang bị trùng.`, fixHint: `Đổi IP của <strong>${window.NetWizUI.escapeHtml(cur.name)}</strong> sang địa chỉ duy nhất trong mạng.`, warnings, hopLogs };
          }
        }

        if (i === 0 && srcMeta.needsIp && (DEVICE_META[dst.type] || DEVICE_META.PC).needsIp && isValidIpv4(src.ip) && isValidIpv4(dst.ip)) {
          if (getSubnet24(src.ip) !== getSubnet24(dst.ip) && !hasRouter) {
            const stopIdx = path.length > 2 ? 1 : 0;
            const stopNode = nodes.find((n) => n.id === path[stopIdx]);
            return {
              ok: false,
              path: path.slice(0, stopIdx + 1),
              failIndex: stopIdx,
              failNodeId: stopNode.id,
              reason: `<strong>${window.NetWizUI.escapeHtml(src.name)}</strong> (<code>${window.NetWizUI.escapeHtml(src.ip)}</code>) và <strong>${window.NetWizUI.escapeHtml(dst.name)}</strong> (<code>${window.NetWizUI.escapeHtml(dst.ip)}</code>) nằm ở 2 mạng con khác nhau nhưng đường truyền <strong>không có Router (Tầng 3)</strong>.`,
              fixHint: "Switch/Hub chỉ chuyển mạch trong cùng mạng LAN. Hãy thêm <strong>Router</strong> nối giữa 2 nhánh hoặc đổi IP 2 máy về cùng dải <code>/24</code> (VD: cùng <code>192.168.1.x</code>).",
              warnings,
              hopLogs: [`${src.name}: Đóng gói ${protoSelect.value} gửi tới ${dst.ip}`]
            };
          }
        }

        if (cur.type === "Hub") {
          warnings.push(`Đường truyền đi qua <strong>${window.NetWizUI.escapeHtml(cur.name)}</strong> (Hub L1) gây phát quảng bá toàn cổng và mở rộng miền xung đột — nên thay bằng Switch L2.`);
          hopLogs.push(`${cur.name} (L1 Hub): Khuếch đại tín hiệu ra mọi cổng (dễ xung đột)`);
        } else if (cur.type === "Switch") {
          hopLogs.push(`${cur.name} (L2 Switch): Đọc MAC đích, chuyển khung đúng cổng ra (giữ nguyên IP & TTL)`);
        } else if (cur.type === "Router") {
          hopLogs.push(`${cur.name} (L3 Router · ${cur.ip}): Gỡ khung Ethernet cũ, tra bảng định tuyến, giảm TTL, đóng khung MAC mới`);
        } else if (i === 0) {
          hopLogs.push(`${cur.name} (${cur.ip || cur.type}): Đóng gói dữ liệu ${protoSelect.value} (L7 → L4 → L3 → L2 → L1)`);
        } else if (i === path.length - 1) {
          hopLogs.push(`${cur.name} (${cur.ip || cur.type}): Nhận khung & mở gói (L1 → L7) thành công!`);
        } else {
          hopLogs.push(`${cur.name} (${cur.ip || cur.type}): Chuyển tiếp gói tin`);
        }
      }

      return { ok: true, path, failIndex: -1, failNodeId: null, reason: "", fixHint: "", warnings, hopLogs };
    }

    function renderSimResultBox(evalRes) {
      simBox.style.display = "block";
      const proto = protoSelect.value || "HTTP";
      const pathNames = evalRes.path.map((id) => window.NetWizUI.escapeHtml(nodes.find((n) => n.id === id)?.name || id)).join(" → ");
      if (!evalRes.ok) {
        const failNode = nodes.find((n) => n.id === evalRes.failNodeId);
        simBox.innerHTML = `
          <div class="alert alert-danger">
            <div class="flex justify-between items-center flex-wrap gap-2 mb-1">
              <strong>Gói tin ${proto} bị dừng vì lỗi tô pô${failNode ? ` tại ${window.NetWizUI.escapeHtml(failNode.name)}` : ""}!</strong>
              <span class="badge badge-danger">Chưa thông mạng</span>
            </div>
            <div class="text-sm mb-1">${evalRes.reason}</div>
            <div class="text-sm mb-2"><strong>Cách sửa:</strong> ${evalRes.fixHint}</div>
            <div class="flex flex-wrap gap-2">
              ${failNode && !evalRes.missingLink ? `<button type="button" class="btn btn-primary btn-sm" id="simFixNodeBtn">Chọn ${window.NetWizUI.escapeHtml(failNode.name)} để sửa</button>` : ""}
              ${evalRes.missingLink ? `<button type="button" class="btn btn-warning btn-sm" id="simEnableLinkBtn">Bật chế độ Nối dây</button>` : ""}
              <button type="button" class="btn btn-secondary btn-sm" id="simRetryBtn">${I("reset", "svg-ico-sm")} Chạy lại sau khi sửa</button>
            </div>
          </div>
        `;
        document.getElementById("simFixNodeBtn")?.addEventListener("click", () => {
          selectedNodeId = failNode.id;
          renderInspector();
          renderCanvas();
          const ipEl = document.getElementById("inspIp");
          if (ipEl) { ipEl.focus(); ipEl.select(); }
        });
        document.getElementById("simEnableLinkBtn")?.addEventListener("click", () => {
          if (is3dMode) set3dMode(false);
          if (!linkMode) linkBtn.click();
        });
        document.getElementById("simRetryBtn")?.addEventListener("click", runPacketSim);
        return;
      }

      const warnHtml = evalRes.warnings.length
        ? `<div class="alert alert-warning mt-2 text-sm"><strong>Lưu ý tối ưu:</strong><ul style="margin:4px 0 0 18px;">${evalRes.warnings.map((w) => `<li>${w}</li>`).join("")}</ul></div>`
        : "";
      simBox.innerHTML = `
        <div class="alert alert-success">
          <div class="flex justify-between items-center flex-wrap gap-2 mb-1">
            <strong>Truyền gói tin ${proto} thành công!</strong>
            <span class="badge badge-success">${evalRes.path.length} thiết bị · ${evalRes.path.length - 1} chặng</span>
          </div>
          <div class="text-sm mono mb-2">Đường đi: <strong>${pathNames}</strong></div>
          <ol class="text-sm" style="margin:0 0 0 18px;">
            ${evalRes.hopLogs.map((h) => `<li>${h}</li>`).join("")}
          </ol>
        </div>
        ${warnHtml}
      `;
    }

    function runPacketSim() {
      stopPacketSim(false);
      const srcId = srcSelect.value;
      const dstId = dstSelect.value;
      const evalRes = evaluateTopologyPacket(srcId, dstId);
      const proto = protoSelect.value || "HTTP";

      if (evalRes.path.length <= 1) {
        simState.errorNodeId = evalRes.failNodeId;
        renderCanvas();
        renderSimResultBox(evalRes);
        return;
      }

      simState.running = true;
      simState.packetLabel = proto;
      simState.packetColor = evalRes.ok ? "#38bdf8" : "#f59e0b";
      runSimBtn.disabled = true;
      stopSimBtn.style.display = "inline-flex";
      simBox.style.display = "block";
      simBox.innerHTML = `<div class="alert alert-info text-sm">Đang truyền gói tin <strong>${proto}</strong> qua sơ đồ tô pô của bạn...</div>`;

      let segIndex = 0;
      const hopDuration = 520;

      function animateHop() {
        if (!simState.running) return;
        const fromNode = nodes.find((n) => n.id === evalRes.path[segIndex]);
        const toNode = nodes.find((n) => n.id === evalRes.path[segIndex + 1]);
        if (!fromNode || !toNode) {
          stopPacketSim(false);
          renderCanvas();
          return;
        }
        simState.activeNodeId = fromNode.id;
        simState.packetPos = { x: fromNode.x, y: fromNode.y };
        renderCanvas();

        const startTime = performance.now();
        function step(now) {
          if (!simState.running) return;
          const t = Math.min(1, (now - startTime) / hopDuration);
          const x = fromNode.x + (toNode.x - fromNode.x) * t;
          const y = fromNode.y + (toNode.y - fromNode.y) * t;
          simState.packetPos = { x, y };
          const pktEl = document.getElementById("topoLivePacket");
          if (pktEl) pktEl.setAttribute("transform", `translate(${x.toFixed(1)}, ${y.toFixed(1)})`);
          if (is3dMode) sync3dPacketPos();
          if (t < 1) {
            simState.rafId = requestAnimationFrame(step);
            return;
          }
          const isFinalFail = !evalRes.ok && segIndex === evalRes.path.length - 2;
          if (isFinalFail) {
            simState.failLinkKey = linkKey(fromNode.id, toNode.id);
            simState.errorNodeId = evalRes.failNodeId;
            simState.activeNodeId = null;
            simState.packetColor = "#ef4444";
            simState.running = false;
            runSimBtn.disabled = false;
            stopSimBtn.style.display = "none";
            renderCanvas();
            renderSimResultBox(evalRes);
            return;
          }
          simState.okLinkKeys.add(linkKey(fromNode.id, toNode.id));
          segIndex++;
          if (segIndex < evalRes.path.length - 1) {
            animateHop();
          } else {
            simState.activeNodeId = toNode.id;
            simState.packetColor = "#10b981";
            simState.running = false;
            runSimBtn.disabled = false;
            stopSimBtn.style.display = "none";
            renderCanvas();
            renderSimResultBox(evalRes);
          }
        }
        simState.rafId = requestAnimationFrame(step);
      }

      animateHop();
    }

    function chooseSubnetPrefix(hostCount) {
      const needed = Math.max(2, hostCount + 2);
      for (let bits = 2; bits <= 8; bits++) {
        if (Math.pow(2, bits) - 2 >= needed) return 32 - bits;
      }
      return 24;
    }

    function buildAiProposal(pcCount, srvCount, deptCount, needInternet) {
      const genNodes = [];
      const genLinks = [];
      const needsRouter = needInternet || deptCount > 1 || srvCount > 0;
      const prefix = chooseSubnetPrefix(Math.ceil(pcCount / deptCount));
      const uncertain = pcCount > 40 && deptCount === 1;
      let macSeq = 1;
      const nextMac = (p) => `${p}:00:00:00:${String(macSeq++).padStart(2, "0")}`;

      let routerId = null;
      if (needsRouter) {
        routerId = "ai_r1";
        genNodes.push({
          id: routerId,
          type: "Router",
          name: needInternet ? "R-Edge" : "R-Core",
          ip: "192.168.10.1",
          mac: nextMac("CC:10"),
          x: srvCount > 0 ? 485 : 590,
          y: 245
        });
      }

      const deptY = deptCount === 1 ? [245]
        : deptCount === 2 ? [145, 345]
        : deptCount === 3 ? [95, 245, 395]
        : [75, 190, 305, 420];

      const switchIds = [];
      for (let d = 0; d < deptCount; d++) {
        const swId = `ai_sw${d + 1}`;
        switchIds.push(swId);
        genNodes.push({
          id: swId,
          type: "Switch",
          name: deptCount === 1 ? "SW-LAN1" : `SW-PB${d + 1}`,
          ip: "",
          mac: nextMac("BB:10"),
          x: 295,
          y: deptY[d]
        });
        if (routerId) genLinks.push({ from: swId, to: routerId });
      }

      const basePerDept = Math.floor(pcCount / deptCount);
      const rem = pcCount % deptCount;
      for (let d = 0; d < deptCount; d++) {
        const countInDept = basePerDept + (d < rem ? 1 : 0);
        const visiblePcs = deptCount === 1 ? Math.min(countInDept, 4) : (deptCount === 2 ? Math.min(countInDept, 2) : 1);
        const subnetOctet = (d + 1) * 10;
        for (let p = 0; p < visiblePcs; p++) {
          const pcId = `ai_pc_${d + 1}_${p + 1}`;
          let yPos = deptY[d];
          if (deptCount === 1) {
            const ys = visiblePcs === 1 ? [245] : visiblePcs === 2 ? [155, 335] : visiblePcs === 3 ? [110, 245, 380] : [80, 190, 300, 410];
            yPos = ys[p];
          } else if (deptCount === 2 && visiblePcs === 2) {
            yPos = deptY[d] + (p === 0 ? -48 : 48);
          }
          const isGrouped = p === visiblePcs - 1 && countInDept > visiblePcs;
          const label = deptCount === 1
            ? (isGrouped ? `PC-${p + 1}..${countInDept}` : `PC-0${p + 1}`)
            : (isGrouped ? `PB${d + 1}-PC1..${countInDept}` : `PB${d + 1}-PC${p + 1}`);
          genNodes.push({
            id: pcId,
            type: "PC",
            name: label,
            ip: `192.168.${subnetOctet}.${10 + p}`,
            mac: nextMac("AA:10"),
            x: 112,
            y: Math.max(48, Math.min(448, yPos))
          });
          genLinks.push({ from: pcId, to: switchIds[d] });
        }
      }

      if (srvCount > 0) {
        const srvYs = srvCount === 1 ? [245]
          : srvCount === 2 ? [155, 335]
          : srvCount === 3 ? [100, 245, 390]
          : srvCount === 4 ? [75, 190, 305, 420]
          : [58, 152, 245, 338, 432];
        const srvAnchor = routerId || switchIds[0];
        for (let s = 0; s < srvCount; s++) {
          const sId = `ai_srv${s + 1}`;
          genNodes.push({
            id: sId,
            type: "Server",
            name: srvCount === 1 ? "SRV-Main" : `SRV-0${s + 1}`,
            ip: routerId ? `10.0.0.${100 + s}` : `192.168.10.${100 + s}`,
            mac: nextMac("DD:10"),
            x: 685,
            y: srvYs[s]
          });
          genLinks.push({ from: srvAnchor, to: sId });
        }
      }

      const topoName = `AI-2: ${pcCount} PC · ${srvCount} Server · ${deptCount} phòng ban`;
      const reasons = [
        `Dùng <strong>${deptCount} Switch L2</strong> thay cho Hub L1 để tách miền xung đột (collision domain) và chuyển mạch theo bảng MAC.`,
        needsRouter
          ? `Bố trí <strong>Router L3 (${needInternet ? "R-Edge" : "R-Core"})</strong> để định tuyến giữa ${deptCount} phòng ban${srvCount > 0 ? ", vùng Server (10.0.0.0/24)" : ""}${needInternet ? " và cổng NAT ra Internet" : ""}.`
          : "Không cần Router vì tất cả máy trạm nằm trong cùng một mạng LAN nội bộ không kết nối Internet.",
        `Gợi ý chia dải IPv4 mỗi phòng ban với tiền tố <code>/${prefix}</code> (<code>192.168.10.0/${prefix}</code>${deptCount > 1 ? ` đến <code>192.168.${deptCount * 10}.0/${prefix}</code>` : ""}) đủ cho ${Math.ceil(pcCount / deptCount)} PC/phòng ban và dự phòng mở rộng.`,
        pcCount > (deptCount === 1 ? 4 : deptCount * 2)
          ? `Canvas hiển thị các nút PC đại diện (${genNodes.filter((n) => n.type === "PC").length} nút) cho tổng cộng ${pcCount} PC thực tế để giữ sơ đồ gọn gàng, không chồng chéo.`
          : `Hiển thị đầy đủ từng thiết bị trên canvas (${genNodes.length} thiết bị, ${genLinks.length} liên kết).`
      ];

      return { topoName, nodes: genNodes, links: genLinks, reasons, uncertain, pcCount, srvCount, deptCount, needInternet, prefix };
    }

    async function logAiAdvisor(promptText, responseText, confidence) {
      try {
        const user = window.NetWizUI.getCurrentUser();
        await window.NetWizAPI.create("aiTutorLogs", {
          userId: user.id || 1,
          feature: "AI-2 Topology Advisor",
          prompt: promptText,
          response: responseText,
          confidence
        });
      } catch {}
    }

    function renderAiFailure(message, focusId) {
      aiOutput.style.display = "block";
      aiOutput.innerHTML = `
        <div class="alert alert-danger">
          <strong>Không thể tạo gợi ý tô pô:</strong> ${message}
          <div class="flex flex-wrap gap-2 mt-2">
            <button type="button" class="btn btn-secondary btn-sm" data-ai-act="edit">Chỉnh sửa</button>
            <button type="button" class="btn btn-primary btn-sm" data-ai-act="retry">Thử lại</button>
            <button type="button" class="btn btn-secondary btn-sm" data-ai-act="dismiss">Bỏ qua</button>
            <button type="button" class="btn btn-outline btn-sm" data-ai-act="manual">Dùng thủ công</button>
            <button type="button" class="btn btn-danger btn-sm" data-ai-act="report">Báo cáo</button>
          </div>
        </div>
      `;
      bindAiActionButtons(focusId, message);
    }

    function bindAiActionButtons(focusId, reportDetail) {
      aiOutput.querySelectorAll("[data-ai-act]").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const act = btn.dataset.aiAct;
          if (act === "edit") {
            const target = document.getElementById(focusId || "aiPcCount");
            if (target) { target.focus(); target.select(); }
          } else if (act === "retry") {
            runAiAdvisor();
          } else if (act === "dismiss") {
            aiOutput.style.display = "none";
            aiOutput.innerHTML = "";
          } else if (act === "manual") {
            aiPanel.style.display = "none";
            window.NetWizUI.toast("Đã chuyển sang chế độ thủ công: bấm thiết bị ở cột trái để tự vẽ tô pô.", "info");
          } else if (act === "report") {
            await logAiAdvisor("Báo cáo sự cố AI-2 Topology Advisor", reportDetail || "Người dùng báo cáo kết quả AI-2 chưa phù hợp.", "low");
            window.NetWizUI.toast("Đã ghi nhận báo cáo AI-2 vào nhật ký hệ thống.", "info");
          } else if (act === "accept" || act === "accept-save") {
            if (!lastAiProposal) return;
            currentTopoId = null;
            nameInput.value = lastAiProposal.topoName;
            nodes = JSON.parse(JSON.stringify(lastAiProposal.nodes));
            links = JSON.parse(JSON.stringify(lastAiProposal.links));
            selectedNodeId = null;
            validationBox.style.display = "none";
            renderInspector();
            renderCanvas();
            await logAiAdvisor(
              `AI-2 gợi ý: ${lastAiProposal.pcCount} PC, ${lastAiProposal.srvCount} Server, ${lastAiProposal.deptCount} phòng ban, Internet=${lastAiProposal.needInternet ? "Có" : "Không"}`,
              `Đã chấp nhận sơ đồ ${nodes.length} thiết bị · ${links.length} liên kết (subnet /${lastAiProposal.prefix}).`,
              lastAiProposal.uncertain ? "medium" : "high"
            );
            if (act === "accept-save") {
              await saveTopology("saved");
              aiPanel.style.display = "none";
            } else {
              window.NetWizUI.toast("Đã áp dụng sơ đồ AI-2 lên canvas. Bạn có thể chỉnh sửa thêm rồi bấm Lưu sơ đồ.", "success");
            }
          } else if (act === "reject") {
            if (lastAiProposal) {
              await logAiAdvisor(
                `AI-2 gợi ý: ${lastAiProposal.pcCount} PC, ${lastAiProposal.srvCount} Server, ${lastAiProposal.deptCount} phòng ban`,
                "Người dùng đã từ chối đề xuất AI-2 và giữ nguyên sơ đồ hiện tại.",
                "low"
              );
            }
            lastAiProposal = null;
            aiOutput.style.display = "none";
            aiOutput.innerHTML = "";
            window.NetWizUI.toast("Đã từ chối gợi ý AI-2, giữ nguyên sơ đồ hiện tại.", "info");
          }
        });
      });
    }

    function runAiAdvisor() {
      const pcRaw = document.getElementById("aiPcCount").value.trim();
      const srvRaw = document.getElementById("aiSrvCount").value.trim();
      const deptRaw = document.getElementById("aiDeptCount").value.trim();
      const needInternet = document.getElementById("aiNeedInternet").checked;

      if (!pcRaw || !srvRaw || !deptRaw) {
        renderAiFailure("Vui lòng nhập đầy đủ số lượng PC, Server và số phòng ban.", !pcRaw ? "aiPcCount" : !srvRaw ? "aiSrvCount" : "aiDeptCount");
        return;
      }
      const pcCount = Number(pcRaw);
      const srvCount = Number(srvRaw);
      const deptCount = Number(deptRaw);
      if (!Number.isInteger(pcCount) || pcCount < 1 || pcCount > 48) {
        renderAiFailure("Số lượng PC phải là số nguyên trong khoảng 1–48.", "aiPcCount");
        return;
      }
      if (!Number.isInteger(srvCount) || srvCount < 0 || srvCount > 5) {
        renderAiFailure("Số lượng Server phải là số nguyên trong khoảng 0–5.", "aiSrvCount");
        return;
      }
      if (!Number.isInteger(deptCount) || deptCount < 1 || deptCount > 4) {
        renderAiFailure("Số phòng ban / Subnet phải là số nguyên trong khoảng 1–4.", "aiDeptCount");
        return;
      }

      aiOutput.style.display = "block";
      window.NetWizUI.renderLoading(aiOutput, "AI-2 đang phân tích quy mô mạng, tính chia subnet và bố trí thiết bị...");

      setTimeout(() => {
        const proposal = buildAiProposal(pcCount, srvCount, deptCount, needInternet);
        lastAiProposal = proposal;
        const warnBanner = proposal.uncertain
          ? `<div class="alert alert-warning mb-2"><strong>Cảnh báo độ tin cậy trung bình:</strong> Bạn nhập <strong>${pcCount} PC</strong> nhưng chỉ dùng <strong>1 phòng ban / 1 Switch</strong>. Miền broadcast có thể quá tải và vượt số cổng một Switch 24 cổng chuẩn. Khuyên tăng số phòng ban lên 2–4 hoặc tinh chỉnh thủ công sau khi áp dụng.</div>`
          : "";
        aiOutput.innerHTML = `
          ${warnBanner}
          <div class="alert ${proposal.uncertain ? "alert-info" : "alert-success"}">
            <div class="flex justify-between items-center flex-wrap gap-2 mb-2">
              <strong>Đề xuất: ${window.NetWizUI.escapeHtml(proposal.topoName)}</strong>
              <span class="badge ${proposal.uncertain ? "badge-warning" : "badge-success"}">${proposal.uncertain ? "Cần xem lại chia nhánh" : "Độ tin cậy cao"}</span>
            </div>
            <div class="text-sm mb-2">Dự kiến tạo <strong>${proposal.nodes.length} thiết bị</strong> và <strong>${proposal.links.length} liên kết</strong> trên canvas (Subnet đề xuất: <code>/${proposal.prefix}</code>).</div>
            <ul style="margin:6px 0 10px 18px;" class="text-sm">
              ${proposal.reasons.map((r) => `<li>${r}</li>`).join("")}
            </ul>
            <div class="flex flex-wrap gap-2">
              <button type="button" class="btn btn-primary btn-sm" data-ai-act="accept">Chấp nhận lên Canvas</button>
              <button type="button" class="btn btn-success btn-sm" data-ai-act="accept-save">Chấp nhận &amp; Lưu ngay</button>
              <button type="button" class="btn btn-secondary btn-sm" data-ai-act="edit">Chỉnh sửa</button>
              <button type="button" class="btn btn-danger btn-sm" data-ai-act="reject">Từ chối</button>
              <button type="button" class="btn btn-outline btn-sm" data-ai-act="manual">Dùng thủ công</button>
              <button type="button" class="btn btn-secondary btn-sm" data-ai-act="report">Báo cáo</button>
            </div>
          </div>
        `;
        bindAiActionButtons("aiDeptCount", `Phản hồi đề xuất AI-2 (${proposal.topoName})`);
      }, 600);
    }

    function renderCanvas() {
      document.getElementById("topoCanvasMeta").textContent = `${nodes.length} thiết bị · ${links.length} liên kết`;
      refreshEndpointSelects();

      const linkEls = links.map((lk, idx) => {
        const a = nodes.find((n) => n.id === lk.from);
        const b = nodes.find((n) => n.id === lk.to);
        if (!a || !b) return "";
        const k = linkKey(lk.from, lk.to);
        const isFail = simState.failLinkKey === k;
        const isOk = simState.okLinkKeys.has(k);
        const lColor = isFail ? "#ef4444" : isOk ? "#10b981" : "#38bdf8";
        const lWidth = isFail || isOk ? 3.8 : 2.6;
        const lDash = isFail || isOk ? "" : 'stroke-dasharray="6 4"';
        return `
          <g class="topo-link" data-link-idx="${idx}" style="cursor:pointer;">
            <line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="transparent" stroke-width="14"/>
            <line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${lColor}" stroke-opacity="${isFail || isOk ? "0.95" : "0.7"}" stroke-width="${lWidth}" ${lDash}/>
          </g>
        `;
      }).join("");

      const nodeEls = nodes.map((n) => {
        const meta = DEVICE_META[n.type] || DEVICE_META.PC;
        const isSel = n.id === selectedNodeId;
        const isLinkSrc = n.id === linkSourceId;
        const isSimErr = n.id === simState.errorNodeId;
        const isSimActive = n.id === simState.activeNodeId;
        const stroke = isSimErr ? "#ef4444" : isSimActive ? "#10b981" : isLinkSrc ? "#ef4444" : isSel ? "#38bdf8" : meta.color;
        const sw = isSimErr || isSimActive || isSel || isLinkSrc ? 3 : 1.6;
        const hasIpIssue = meta.needsIp && !n.ip;

        return `
          <g class="topo-node" data-node-id="${n.id}" transform="translate(${n.x}, ${n.y})" style="cursor:${linkMode ? "crosshair" : "grab"};">
            <rect x="-52" y="-34" width="104" height="72" rx="12" fill="${isSimErr ? "#2a1219" : "#162032"}" stroke="${stroke}" stroke-width="${sw}"/>
            ${isSimErr ? `<rect x="-24" y="-45" width="48" height="16" rx="8" fill="#ef4444"/><text x="0" y="-34" text-anchor="middle" font-size="9" font-weight="800" fill="#fff">LỖI</text>` : (hasIpIssue ? `<circle cx="42" cy="-24" r="7" fill="#ef4444"/><text x="42" y="-20.5" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">!</text>` : "")}
            <g style="color:${meta.color}">${svgIconPath(n.type)}</g>
            <text x="0" y="14" text-anchor="middle" font-size="11" font-weight="700" fill="#f8fafc">${window.NetWizUI.escapeHtml(n.name)}</text>
            <text x="0" y="28" text-anchor="middle" font-size="9" font-family="monospace" fill="#94a3b8">${window.NetWizUI.escapeHtml(n.ip || (meta.needsIp ? "Chưa có IP" : n.type))}</text>
          </g>
        `;
      }).join("");

      const packetEl = simState.packetPos ? `
        <g id="topoLivePacket" transform="translate(${simState.packetPos.x.toFixed(1)}, ${simState.packetPos.y.toFixed(1)})" style="pointer-events:none;">
          <rect x="-28" y="-13" width="56" height="26" rx="13" fill="${simState.packetColor}" stroke="#0f172a" stroke-width="2"/>
          <text x="0" y="4" text-anchor="middle" font-size="10" font-weight="800" font-family="monospace" fill="#0f172a">${window.NetWizUI.escapeHtml(simState.packetLabel)}</text>
        </g>
      ` : "";

      svg.innerHTML = linkEls + nodeEls + packetEl;
      if (is3dMode) rebuild3dTopology();

      svg.querySelectorAll(".topo-link").forEach((el) => {
        el.addEventListener("click", (e) => {
          e.stopPropagation();
          links.splice(Number(el.dataset.linkIdx), 1);
          renderCanvas();
          window.NetWizUI.toast("Đã xóa đường nối cáp.", "info");
        });
      });

      svg.querySelectorAll(".topo-node").forEach((el) => {
        el.addEventListener("pointerdown", (e) => {
          e.stopPropagation();
          const id = el.dataset.nodeId;
          if (linkMode) {
            if (!linkSourceId) { linkSourceId = id; renderCanvas(); }
            else if (linkSourceId === id) { linkSourceId = null; renderCanvas(); }
            else {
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
          if (node) dragging = { id, dx: node.x - pt.x, dy: node.y - pt.y };
          renderCanvas();
        });
      });
    }

    function getSvgPoint(e) {
      const rect = svg.getBoundingClientRect();
      return { x: ((e.clientX - rect.left) / rect.width) * 800, y: ((e.clientY - rect.top) / rect.height) * 500 };
    }

    svg.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const pt = getSvgPoint(e);
      const node = nodes.find((n) => n.id === dragging.id);
      if (node) {
        node.x = Math.max(58, Math.min(742, Math.round(pt.x + dragging.dx)));
        node.y = Math.max(42, Math.min(452, Math.round(pt.y + dragging.dy)));
        renderCanvas();
      }
    });
    window.addEventListener("pointerup", () => { dragging = null; });

    function renderInspector() {
      const box = document.getElementById("topoInspectorBody");
      const node = nodes.find((n) => n.id === selectedNodeId);
      if (!node) {
        box.innerHTML = `<div class="state-box" style="padding:20px 12px;"><div class="text-sm">Chọn một thiết bị trên sơ đồ để cấu hình.</div></div>`;
        return;
      }
      const meta = DEVICE_META[node.type] || DEVICE_META.PC;
      box.innerHTML = `
        <div class="form-group"><label class="form-label">Loại</label><input class="form-control" value="${node.type}" disabled /></div>
        <div class="form-group"><label class="form-label" for="inspName">Tên thiết bị</label><input id="inspName" class="form-control" value="${window.NetWizUI.escapeHtml(node.name)}" /></div>
        <div class="form-group"><label class="form-label" for="inspIp">IPv4 ${meta.needsIp ? "*" : "(tùy chọn)"}</label><input id="inspIp" class="form-control mono" value="${window.NetWizUI.escapeHtml(node.ip || "")}" /></div>
        <div class="form-group"><label class="form-label" for="inspMac">Địa chỉ MAC</label><input id="inspMac" class="form-control mono" value="${window.NetWizUI.escapeHtml(node.mac || "")}" /></div>
        <div class="flex gap-2">
          <button type="button" class="btn btn-primary btn-sm" id="inspApplyBtn" style="flex:1;">Cập nhật</button>
          <button type="button" class="btn btn-danger btn-sm" id="inspDeleteBtn">Xóa</button>
        </div>
      `;
      document.getElementById("inspApplyBtn").addEventListener("click", () => {
        node.name = document.getElementById("inspName").value.trim() || node.name;
        node.ip = document.getElementById("inspIp").value.trim();
        node.mac = document.getElementById("inspMac").value.trim();
        stopPacketSim(false);
        renderCanvas();
        window.NetWizUI.toast(`Đã cập nhật ${node.name}`, "success");
      });
      document.getElementById("inspDeleteBtn").addEventListener("click", () => {
        stopPacketSim(true);
        nodes = nodes.filter((n) => n.id !== node.id);
        links = links.filter((l) => l.from !== node.id && l.to !== node.id);
        selectedNodeId = null;
        renderInspector();
        renderCanvas();
      });
    }

    function validateTopology() {
      const issues = [];
      if (nodes.length < 2) issues.push("Sơ đồ cần tối thiểu 2 thiết bị để kiểm tra kết nối.");
      const ipRegex = /^(\d{1,3}\.){3}\d{1,3}$/;
      const seenIps = new Set();
      nodes.forEach((n) => {
        const meta = DEVICE_META[n.type] || DEVICE_META.PC;
        if (!links.some((l) => l.from === n.id || l.to === n.id)) issues.push(`Thiết bị <strong>${n.name}</strong> chưa được nối cáp.`);
        if (meta.needsIp) {
          if (!n.ip) issues.push(`Thiết bị <strong>${n.name}</strong> chưa cấu hình IPv4.`);
          else if (!ipRegex.test(n.ip)) issues.push(`IP không hợp lệ trên <strong>${n.name}</strong>: <code>${n.ip}</code>.`);
          else if (seenIps.has(n.ip)) issues.push(`Trùng IP <code>${n.ip}</code> trên <strong>${n.name}</strong>.`);
          else seenIps.add(n.ip);
        }
      });
      if (nodes.some((n) => n.type === "Hub")) issues.push("Gợi ý: Nên thay Hub (Tầng 1) bằng Switch (Tầng 2) để giảm miền xung đột.");
      validationBox.style.display = "block";
      validationBox.innerHTML = issues.length === 0
        ? `<div class="alert alert-success"><strong>Sơ đồ hợp lệ:</strong> Tất cả ${nodes.length} thiết bị đều đã kết nối liên thông và cấu hình IP chuẩn.</div>`
        : `<div class="alert alert-warning"><strong>Phát hiện ${issues.length} lưu ý:</strong><ul style="margin:6px 0 0 18px;">${issues.map((i) => `<li>${i}</li>`).join("")}</ul></div>`;
    }

    async function loadTopologies(selectId = null) {
      loadSelect.innerHTML = `<option value="">Đang tải danh sách sơ đồ...</option>`;
      try {
        topologies = await window.NetWizAPI.getAll("topologies");
        loadSelect.innerHTML = `<option value="">-- Tạo mới / Chọn sơ đồ mẫu --</option>` +
          topologies.map((t) => `<option value="${t.id}">${t.isTemplate ? "[Mẫu] " : ""}${window.NetWizUI.escapeHtml(t.name)} (${t.status === "draft" ? "Nháp" : t.status === "archived" ? "Lưu trữ" : "Đã lưu"})</option>`).join("");
        const target = selectId ? topologies.find((t) => String(t.id) === String(selectId)) : topologies[0];
        if (target) { loadSelect.value = target.id; applyTopology(target); }
        else { nodes = []; links = []; renderInspector(); renderCanvas(); }
      } catch {
        loadSelect.innerHTML = `<option value="">Lỗi tải sơ đồ</option>`;
        validationBox.style.display = "block";
        window.NetWizUI.renderError(validationBox, () => loadTopologies(selectId), "Không thể tải danh sách sơ đồ tô pô.");
      }
    }

    function applyTopology(t) {
      stopPacketSim(true);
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
      if (!name) { window.NetWizUI.toast("Vui lòng nhập tên sơ đồ!", "warning"); return; }
      const user = window.NetWizUI.getCurrentUser();
      const payload = { name, chapterId: 5, authorId: user.id, isTemplate: isTeacher, protocol: protoSelect.value, status, description: `${nodes.length} thiết bị · ${links.length} liên kết`, nodes, links };
      if (currentTopoId && topologies.some((t) => t.id === currentTopoId && (isTeacher || !t.isTemplate))) {
        await window.NetWizAPI.update("topologies", currentTopoId, payload);
        window.NetWizUI.toast(`Đã cập nhật "${name}"`, "success");
        await loadTopologies(currentTopoId);
      } else {
        const created = await window.NetWizAPI.create("topologies", payload);
        window.NetWizUI.toast(`Đã tạo mới "${name}"`, "success");
        await loadTopologies(created.id);
      }
    }

    root.querySelectorAll("[data-add-type]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const type = btn.dataset.addType;
        const meta = DEVICE_META[type];
        const count = nodes.filter((n) => n.type === type).length + 1;
        const id = "n" + Date.now() + Math.floor(Math.random() * 100);
        nodes.push({
          id, type, name: `${type}-${count}`,
          ip: meta.needsIp ? (type === "PC" ? `192.168.1.${10 + count}` : meta.defaultIp) : "",
          mac: `AA:BB:CC:00:00:${String(nodes.length + 1).padStart(2, "0")}`,
          x: 120 + ((nodes.length * 95) % 560),
          y: 120 + ((nodes.length * 75) % 280)
        });
        selectedNodeId = id;
        renderInspector();
        renderCanvas();
      });
    });

    linkBtn.addEventListener("click", () => {
      if (is3dMode) set3dMode(false);
      linkMode = !linkMode;
      linkSourceId = null;
      linkBtn.innerHTML = `${I("link", "svg-ico-sm")} Nối dây: ${linkMode ? "BẬT" : "TẮT"}`;
      linkBtn.className = linkMode ? "btn btn-warning btn-sm" : "btn btn-secondary btn-sm";
      modeBadge.textContent = linkMode ? "Chế độ: Bấm 2 thiết bị để nối" : "Chế độ: Di chuyển & Chọn";
      renderCanvas();
    });
    loadSelect.addEventListener("change", (e) => {
      const t = topologies.find((x) => String(x.id) === e.target.value);
      if (t) applyTopology(t);
    });
    document.getElementById("topoAiToggleBtn").addEventListener("click", () => {
      const opening = aiPanel.style.display === "none";
      aiPanel.style.display = opening ? "block" : "none";
      if (opening) document.getElementById("aiPcCount")?.focus();
    });
    document.getElementById("topoAiCloseBtn").addEventListener("click", () => {
      aiPanel.style.display = "none";
    });
    document.getElementById("topoAiManualTopBtn").addEventListener("click", () => {
      aiPanel.style.display = "none";
      window.NetWizUI.toast("Đã chuyển sang chế độ thủ công: chọn thiết bị bên trái để tự vẽ.", "info");
    });
    document.getElementById("topoAiForm").addEventListener("submit", (e) => {
      e.preventDefault();
      runAiAdvisor();
    });
    document.getElementById("topoCheckBtn").addEventListener("click", validateTopology);
    document.getElementById("topoDraftBtn").addEventListener("click", () => saveTopology("draft"));
    document.getElementById("topoSaveBtn").addEventListener("click", () => saveTopology("saved"));
    document.getElementById("topoArchiveBtn").addEventListener("click", async () => {
      if (!currentTopoId) { window.NetWizUI.toast("Chưa chọn sơ đồ đã lưu để lưu trữ.", "warning"); return; }
      await window.NetWizAPI.update("topologies", currentTopoId, { status: "archived" });
      window.NetWizUI.toast("Đã chuyển sơ đồ sang trạng thái Lưu trữ.", "info");
      loadTopologies();
    });
    topo3dToggleBtn.addEventListener("click", () => set3dMode(!is3dMode));
    runSimBtn.addEventListener("click", runPacketSim);
    stopSimBtn.addEventListener("click", () => {
      stopPacketSim(true);
      renderCanvas();
    });
    document.getElementById("topoClearBtn").addEventListener("click", () => {
      stopPacketSim(true);
      currentTopoId = null; nodes = []; links = []; selectedNodeId = null; nameInput.value = "Sơ đồ mới";
      validationBox.style.display = "none"; renderInspector(); renderCanvas();
    });
    loadTopologies();
  }

  window.NetWizTopology = { initTopologyEditor };
})();
