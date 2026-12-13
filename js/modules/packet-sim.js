/* ==========================================================================
   NetWiz — Interactive Step-by-Step TCP/IP Packet Flow Simulator
   Inspired by Cisco Packet Tracer Simulation Mode & Packet Journey
   ========================================================================== */
(function () {
  const NODES = {
    pc: { id: "pc", label: "PC-01 (Client)", ip: "192.168.1.10", mac: "AA:11:22:33:44:01", x: 100, y: 120, layers: ["L7", "L4", "L3", "L2", "L1"] },
    sw1: { id: "sw1", label: "SW-1 (Switch L2)", ip: "Không có IP", mac: "MAC Table LAN1", x: 280, y: 120, layers: ["L2", "L1"] },
    r1: { id: "r1", label: "R1 (Router L3)", ip: "192.168.1.1 | 10.0.0.1", mac: "CC:01 | CC:02", x: 480, y: 120, layers: ["L3", "L2", "L1"] },
    sw2: { id: "sw2", label: "SW-2 (Switch L2)", ip: "Không có IP", mac: "MAC Table LAN2", x: 680, y: 120, layers: ["L2", "L1"] },
    srv: { id: "srv", label: "WEB-SRV (Server)", ip: "10.0.0.100", mac: "DD:99:88:77:66:01", x: 860, y: 120, layers: ["L7", "L4", "L3", "L2", "L1"] }
  };

  const LAYER_Y = { L7: 202, L4: 230, L3: 258, L2: 286, L1: 314 };
  const LAYER_COLOR = {
    L7: "#8b5cf6",
    L4: "#3b82f6",
    L3: "#10b981",
    L2: "#f59e0b",
    L1: "#ef4444"
  };

  function buildScenario(type) {
    const cfg = {
      HTTP: {
        name: "HTTP GET Request (TCP :80)",
        appProto: "HTTP/1.1",
        payload: "GET /index.html HTTP/1.1 | Host: netwiz.edu.vn",
        transProto: "TCP",
        srcPort: 51422,
        dstPort: 80,
        flags: "PSH, ACK | Seq=101",
        isICMP: false
      },
      HTTPS: {
        name: "HTTPS Secure Request (TLS/TCP :443)",
        appProto: "HTTPS (TLS 1.3)",
        payload: "[Encrypted App Data: 0x9f4a...c82b]",
        transProto: "TCP",
        srcPort: 52310,
        dstPort: 443,
        flags: "PSH, ACK | Seq=409",
        isICMP: false
      },
      DNS: {
        name: "DNS Domain Lookup (UDP :53)",
        appProto: "DNS Query",
        payload: "Query A: netwiz.edu.vn (ID=0x4a2f)",
        transProto: "UDP",
        srcPort: 54018,
        dstPort: 53,
        flags: "Length=42 bytes (Không kết nối)",
        isICMP: false
      },
      ICMP: {
        name: "ICMP Ping Echo Request (L3)",
        appProto: "Ping Utility",
        payload: "ICMP Echo Request (Type=8, Code=0, Seq=1)",
        transProto: "Không dùng L4",
        srcPort: "—",
        dstPort: "—",
        flags: "Chạy trực tiếp trên IP (Protocol=1)",
        isICMP: true
      }
    }[type] || {};

    const steps = [
      {
        id: 1, node: "pc", layer: "L7", px: 100, py: LAYER_Y.L7, cable: null,
        pduName: "Data (Dữ liệu)",
        action: "Đóng gói tầng Ứng dụng (L7)",
        title: "PC-01 tạo dữ liệu ứng dụng",
        desc: `Trình duyệt/ứng dụng trên PC-01 khởi tạo yêu cầu ${cfg.appProto}: "${cfg.payload}". Lúc này gói tin mới chỉ là dữ liệu thô (Data).`,
        headers: ["L7"],
        details: {
          L7: { "Giao thức": cfg.appProto, "Nội dung (Payload)": cfg.payload, "Kích thước": "64 bytes" }
        }
      },
      {
        id: 2, node: "pc", layer: cfg.isICMP ? "L3" : "L4", px: 100, py: cfg.isICMP ? LAYER_Y.L3 : LAYER_Y.L4, cable: null,
        pduName: cfg.isICMP ? "ICMP Message (Bỏ qua L4)" : `${cfg.transProto} Segment`,
        action: cfg.isICMP ? "ICMP bỏ qua tầng Giao vận (L4)" : `Đóng gói tầng Giao vận (L4 - ${cfg.transProto})`,
        title: cfg.isICMP ? "PC-01 chuyển thẳng xuống tầng Mạng" : `PC-01 gắn Header ${cfg.transProto} (Port ${cfg.srcPort} → ${cfg.dstPort})`,
        desc: cfg.isICMP
          ? "ICMP là giao thức chẩn đoán hoạt động trực tiếp trên tầng Mạng (L3), không sử dụng số cổng TCP/UDP ở tầng 4."
          : `Tầng 4 bọc dữ liệu bằng Header ${cfg.transProto}, gắn Cổng nguồn ngẫu nhiên (${cfg.srcPort}) và Cổng đích dịch vụ (${cfg.dstPort}) để máy chủ biết chuyển cho tiến trình nào.`,
        headers: cfg.isICMP ? ["L7"] : ["L4", "L7"],
        details: cfg.isICMP
          ? { L7: { "Giao thức": "ICMP Echo", "Loại": "Type 8 (Request)" } }
          : {
              L4: { "Giao thức": cfg.transProto, "Cổng nguồn (Src Port)": cfg.srcPort, "Cổng đích (Dst Port)": cfg.dstPort, "Cờ / Thông tin": cfg.flags },
              L7: { "Giao thức": cfg.appProto, "Payload": cfg.payload }
            }
      },
      {
        id: 3, node: "pc", layer: "L3", px: 100, py: LAYER_Y.L3, cable: null,
        pduName: "IPv4 Packet (Gói tin)",
        action: "Đóng gói tầng Mạng (L3 - IPv4)",
        title: "PC-01 gắn Header IP (192.168.1.10 → 10.0.0.100)",
        desc: "Tầng Mạng gắn địa chỉ IP nguồn (192.168.1.10), IP đích (10.0.0.100) và TTL = 64. PC-01 so sánh Subnet Mask thấy 10.0.0.100 KHÁC mạng LAN nên quyết định gửi qua Default Gateway (Router R1: 192.168.1.1).",
        headers: cfg.isICMP ? ["L3", "L7"] : ["L3", "L4", "L7"],
        details: {
          L3: { "IP Nguồn (Src IP)": "192.168.1.10", "IP Đích (Dst IP)": "10.0.0.100", "TTL": "64", "Protocol": cfg.isICMP ? "1 (ICMP)" : (cfg.transProto === "TCP" ? "6 (TCP)" : "17 (UDP)") },
          ...(cfg.isICMP ? {} : { L4: { "Giao thức": cfg.transProto, "Port": `${cfg.srcPort} → ${cfg.dstPort}` } }),
          L7: { "Payload": cfg.payload }
        }
      },
      {
        id: 4, node: "pc", layer: "L2", px: 100, py: LAYER_Y.L2, cable: null,
        pduName: "Ethernet Frame (Khung)",
        action: "Đóng gói tầng Liên kết (L2 - Ethernet II)",
        title: "PC-01 gắn Header Ethernet (MAC đích = Router R1)",
        desc: "Tầng 2 bọc IP Packet bằng khung Ethernet: Src MAC = AA:11:22:33:44:01 (PC-01), Dst MAC = CC:00:00:00:00:01 (cổng Gi0/0 của Router R1 nhờ bảng ARP), kèm mã kiểm lỗi FCS ở cuối khung.",
        headers: cfg.isICMP ? ["L2", "L3", "L7", "FCS"] : ["L2", "L3", "L4", "L7", "FCS"],
        details: {
          L2: { "MAC Nguồn (Src MAC)": "AA:11:22:33:44:01 (PC-01)", "MAC Đích (Dst MAC)": "CC:00:00:00:00:01 (R1 Gi0/0)", "EtherType": "0x0800 (IPv4)", "Trailer": "FCS (CRC-32)" },
          L3: { "IP Nguồn → Đích": "192.168.1.10 → 10.0.0.100", "TTL": "64" },
          ...(cfg.isICMP ? {} : { L4: { "Port": `${cfg.srcPort} → ${cfg.dstPort} (${cfg.transProto})` } }),
          L7: { "Payload": cfg.payload }
        }
      },
      {
        id: 5, node: "pc", layer: "L1", px: 190, py: LAYER_Y.L1, cable: "pc-sw1",
        pduName: "Bits (Tín hiệu vật lý)",
        action: "Truyền tầng Vật lý (L1) từ PC-01 → SW-1",
        title: "Chuyển khung thành chuỗi bit 0/1 chạy trên cáp mạng",
        desc: "Card mạng (NIC) của PC-01 mã hóa toàn bộ khung Ethernet thành xung điện nhị phân (Bits) và đẩy lên cáp Ethernet UTP đi tới cổng Fa0/1 của Switch SW-1.",
        headers: ["L1"],
        bits: "10101010 11001100 00000000 00000001 00001000 00000000 01000101 00000000 11000000 10101000 00000001 00001010",
        details: {
          L1: { "Chặng truyền": "PC-01 (NIC) ──► SW-1 (Fa0/1)", "Môi trường": "Cáp xoắn đôi Cat6 (1 Gbps)", "Đơn vị": "Bits (0/1)" }
        }
      },
      {
        id: 6, node: "sw1", layer: "L2", px: 280, py: LAYER_Y.L2, cable: null,
        pduName: "Ethernet Frame tại Switch L2",
        action: "Switch SW-1 xử lý ở tầng 2 (MAC Table)",
        title: "SW-1 tra bảng MAC và chuyển tiếp tới Router R1",
        desc: "Switch SW-1 chỉ hoạt động tới Tầng 2! Nó đọc MAC đích CC:00:00:00:00:01, đối chiếu bảng MAC Table thấy nằm ở cổng Fa0/24 (nối Router R1), rồi chuyển nguyên khung đi mà KHÔNG thay đổi MAC hay IP.",
        headers: cfg.isICMP ? ["L2", "L3", "L7", "FCS"] : ["L2", "L3", "L4", "L7", "FCS"],
        details: {
          L2: { "Thiết bị xử lý": "Switch SW-1 (Tầng 2)", "Tra bảng MAC": "CC:00:00:00:00:01 → Cổng Fa0/24", "Sửa đổi Header?": "KHÔNG (giữ nguyên Frame)" },
          L3: { "IP (Không bị đọc)": "192.168.1.10 → 10.0.0.100" }
        }
      },
      {
        id: 7, node: "sw1", layer: "L1", px: 380, py: LAYER_Y.L1, cable: "sw1-r1",
        pduName: "Bits (SW-1 → R1)",
        action: "Truyền tín hiệu từ SW-1 → Router R1",
        title: "Khung Ethernet đi từ Switch SW-1 sang Router R1",
        desc: "Switch phát chuỗi bit ra đúng cổng Fa0/24 hướng tới cổng Gi0/0 của Router R1 (tránh quảng bá thừa sang các PC khác trong LAN 1).",
        headers: ["L1"],
        bits: "11001100 00000000 00000000 00000001 10101010 00010001 00100010 00110011 00001000 00000000 01000101 00000000",
        details: {
          L1: { "Chặng truyền": "SW-1 (Fa0/24) ──► R1 (Gi0/0)", "Loại chuyển tiếp": "Unicast (đúng cổng đích)" }
        }
      },
      {
        id: 8, node: "r1", layer: "L3", px: 480, py: LAYER_Y.L3, cable: null,
        pduName: "IPv4 Packet tại Router R1",
        action: "Router R1 mở gói L2 → Tra bảng định tuyến L3",
        title: "Router R1 gỡ Ethernet cũ, đọc IP đích & giảm TTL (64 → 63)",
        desc: "Router R1 nhận khung khớp MAC cổng Gi0/0, gỡ bỏ Header Ethernet cũ để đọc IP đích 10.0.0.100. Bảng định tuyến cho biết mạng 10.0.0.0/24 nối trực tiếp qua cổng Gi0/1. Router giảm TTL từ 64 xuống 63!",
        headers: cfg.isICMP ? ["L3", "L7"] : ["L3", "L4", "L7"],
        details: {
          L3: { "IP Nguồn (Giữ nguyên)": "192.168.1.10", "IP Đích (Giữ nguyên)": "10.0.0.100", "TTL (Đã giảm!)": "64 → 63", "Quyết định định tuyến": "10.0.0.0/24 → Ra cổng Gi0/1" },
          ...(cfg.isICMP ? {} : { L4: { "Port (Giữ nguyên)": `${cfg.srcPort} → ${cfg.dstPort}` } })
        }
      },
      {
        id: 9, node: "r1", layer: "L2", px: 480, py: LAYER_Y.L2, cable: null,
        pduName: "Ethernet Frame MỚI tại R1",
        action: "Router R1 đóng gói lại Header Ethernet MỚI (L2)",
        title: "R1 thay MAC nguồn/đích mới cho chặng LAN 2",
        desc: "ĐIỂM THEN CHỐT: Router bọc lại gói IP vào khung Ethernet MỚI với Src MAC = CC:00:00:00:00:02 (cổng Gi0/1 của R1) và Dst MAC = DD:99:88:77:66:01 (WEB-SRV). Địa chỉ IP vẫn giữ nguyên tuyệt đối!",
        headers: cfg.isICMP ? ["L2", "L3", "L7", "FCS"] : ["L2", "L3", "L4", "L7", "FCS"],
        details: {
          L2: { "MAC Nguồn MỚI": "CC:00:00:00:00:02 (R1 Gi0/1)", "MAC Đích MỚI": "DD:99:88:77:66:01 (WEB-SRV)", "EtherType": "0x0800 (IPv4)", "Trailer": "FCS mới" },
          L3: { "IP Nguồn → Đích": "192.168.1.10 → 10.0.0.100 (Không đổi)", "TTL": "63" }
        }
      },
      {
        id: 10, node: "sw2", layer: "L2", px: 680, py: LAYER_Y.L2, cable: "r1-sw2-srv",
        pduName: "Ethernet Frame qua SW-2 (LAN 2)",
        action: "Truyền qua Switch SW-2 tới Máy chủ WEB-SRV",
        title: "SW-2 chuyển tiếp khung Ethernet mới tới WEB-SRV",
        desc: "Khung Ethernet mới rời cổng Gi0/1 của Router R1, đi qua Switch SW-2 (tra bảng MAC thấy DD:99:88:77:66:01 ở cổng Fa0/10) và đến đúng card mạng của WEB-SRV.",
        headers: cfg.isICMP ? ["L2", "L3", "L7", "FCS"] : ["L2", "L3", "L4", "L7", "FCS"],
        details: {
          L2: { "Chặng truyền": "R1 (Gi0/1) ──► SW-2 ──► WEB-SRV", "MAC Đích": "DD:99:88:77:66:01 (Khớp WEB-SRV)" },
          L3: { "IP": "192.168.1.10 → 10.0.0.100 | TTL=63" }
        }
      },
      {
        id: 11, node: "srv", layer: "L2", px: 860, py: LAYER_Y.L2, cable: null,
        pduName: "Mở gói L2 tại WEB-SRV",
        action: "Máy chủ kiểm tra MAC & FCS rồi gỡ Header Ethernet",
        title: "WEB-SRV xác nhận đúng MAC của mình → Gỡ lớp L2",
        desc: "Quá trình Mở gói (Decapsulation) bắt đầu! WEB-SRV kiểm tra mã lỗi FCS hợp lệ và thấy Dst MAC trùng với MAC của mình, nên bóc bỏ Header Ethernet và đẩy IP Packet lên tầng 3.",
        headers: cfg.isICMP ? ["L3", "L7"] : ["L3", "L4", "L7"],
        details: {
          L2: { "Trạng thái": "Đã kiểm tra FCS OK & Gỡ bỏ Header Ethernet" },
          L3: { "Đẩy lên tầng 3": "IPv4 Packet (192.168.1.10 → 10.0.0.100)" }
        }
      },
      {
        id: 12, node: "srv", layer: "L3", px: 860, py: LAYER_Y.L3, cable: null,
        pduName: "Mở gói L3 tại WEB-SRV",
        action: "Máy chủ xác nhận IP đích → Gỡ Header IPv4",
        title: "WEB-SRV khớp IP 10.0.0.100 → Gỡ lớp L3",
        desc: "Tầng Mạng xác nhận gói tin gửi cho đúng IP 10.0.0.100 của máy chủ, đọc trường Protocol để biết giao thức tầng trên, sau đó gỡ Header IPv4.",
        headers: cfg.isICMP ? ["L7"] : ["L4", "L7"],
        details: {
          L3: { "Trạng thái": "Khớp IP 10.0.0.100 → Đã gỡ bỏ Header IPv4" },
          ...(cfg.isICMP ? { L7: { "Đẩy tới": "ICMP Handler (Chuẩn bị Echo Reply)" } } : { L4: { "Đẩy lên tầng 4": `${cfg.transProto} Segment (Dst Port ${cfg.dstPort})` } })
        }
      },
      {
        id: 13, node: "srv", layer: cfg.isICMP ? "L7" : "L4", px: 860, py: cfg.isICMP ? LAYER_Y.L7 : LAYER_Y.L4, cable: null,
        pduName: cfg.isICMP ? "Xử lý ICMP" : `Mở gói L4 (${cfg.transProto})`,
        action: cfg.isICMP ? "Xử lý thông điệp ICMP" : `Xác định tiến trình qua Port ${cfg.dstPort}`,
        title: cfg.isICMP ? "Hệ điều hành tiếp nhận ICMP Echo Request" : `WEB-SRV khớp Port ${cfg.dstPort} → Gỡ Header ${cfg.transProto}`,
        desc: cfg.isICMP
          ? "Hệ điều hành máy chủ đọc yêu cầu Ping Echo Request (Type 8) từ 192.168.1.10."
          : `Tầng Giao vận đọc Cổng đích ${cfg.dstPort} (${cfg.appProto}), kiểm tra thứ tự/checksum rồi gỡ bỏ Header ${cfg.transProto} để giao dữ liệu cho phần mềm máy chủ.`,
        headers: ["L7"],
        details: {
          ...(cfg.isICMP ? {} : { L4: { "Trạng thái": `Khớp Port ${cfg.dstPort} → Đã gỡ Header ${cfg.transProto}` } }),
          L7: { "Dữ liệu thu được": cfg.payload }
        }
      },
      {
        id: 14, node: "srv", layer: "L7", px: 860, py: LAYER_Y.L7, cable: null,
        pduName: "Hoàn tất truyền gói tin!",
        action: "Tầng Ứng dụng (L7) nhận trọn vẹn dữ liệu gốc",
        title: `🎉 Hoàn tất! WEB-SRV nhận thành công yêu cầu ${cfg.appProto}`,
        desc: `Dữ liệu "${cfg.payload}" đã đến đúng ứng dụng đích trên WEB-SRV sau khi đi qua 5 tầng đóng gói, 2 Switch (L2), 1 Router (L3 - đổi MAC, giảm TTL) và mở gói ngược lại. Bạn có thể bấm Đặt lại hoặc đổi giao thức khác để so sánh!`,
        headers: ["L7"],
        details: {
          L7: { "Trạng thái": "200 OK / Đã tiếp nhận thành công", "Giao thức": cfg.appProto, "Payload gốc": cfg.payload }
        }
      }
    ];

    return { cfg, steps };
  }

  function initPacketSimulator(containerId, options = {}) {
    const root = document.getElementById(containerId);
    if (!root) return;

    let protocol = options.initialProtocol || "HTTP";
    let scenario = buildScenario(protocol);
    let stepIndex = 0; // 0..13
    let timer = null;
    let speedMs = 1500;
    let activePduX = scenario.steps[0].px;
    let activePduY = scenario.steps[0].py;
    let animFrame = null;

    function renderShell() {
      root.innerHTML = `
        <div class="sim-controls">
          <div class="flex flex-wrap items-center gap-2">
            <label for="simProtoSelect" class="fw-bold text-sm">Kịch bản:</label>
            <select id="simProtoSelect" class="form-select" style="width:auto;min-width:210px;">
              <option value="HTTP">HTTP GET (TCP :80)</option>
              <option value="HTTPS">HTTPS TLS (TCP :443)</option>
              <option value="DNS">DNS Query (UDP :53)</option>
              <option value="ICMP">ICMP Ping (L3 Network)</option>
            </select>
            <select id="simSpeedSelect" class="form-select" style="width:auto;" title="Tốc độ tự động chạy">
              <option value="2200">0.5x (Chậm)</option>
              <option value="1500" selected>1x (Chuẩn)</option>
              <option value="850">2x (Nhanh)</option>
            </select>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <button class="btn btn-secondary btn-sm" id="simPrevBtn">⏮ Bước trước</button>
            <button class="btn btn-primary btn-sm" id="simPlayBtn">▶ Tự động chạy</button>
            <button class="btn btn-primary btn-sm" id="simNextBtn">Bước tiếp theo ⏭</button>
            <button class="btn btn-secondary btn-sm" id="simResetBtn">↺ Đặt lại</button>
          </div>
        </div>

        <div class="sim-stage-wrap">
          <div class="flex items-center justify-between flex-wrap gap-2 mb-2">
            <div class="flex items-center gap-2">
              <span class="badge badge-primary" id="simStepBadge">Bước 1 / 14</span>
              <strong id="simStepHeadline"></strong>
            </div>
            <div class="flex items-center gap-2 text-sm">
              <span class="badge" style="background:var(--layer-app-bg);color:var(--layer-app)">L7 App</span>
              <span class="badge" style="background:var(--layer-trans-bg);color:var(--layer-trans)">L4 Trans</span>
              <span class="badge" style="background:var(--layer-net-bg);color:var(--layer-net)">L3 Net</span>
              <span class="badge" style="background:var(--layer-link-bg);color:var(--layer-link)">L2 Link</span>
              <span class="badge" style="background:var(--layer-phys-bg);color:var(--layer-phys)">L1 Phys</span>
            </div>
          </div>

          <svg id="simSvg" class="sim-svg" viewBox="0 0 960 350" role="img" aria-label="Sơ đồ mô phỏng luồng gói tin qua các tầng TCP/IP">
            <defs>
              <filter id="glow">
                <feGaussianBlur stdDeviation="3.5" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>

            <!-- Subnet zone backgrounds -->
            <rect x="20" y="18" width="350" height="320" rx="14" fill="rgba(37,99,235,0.05)" stroke="rgba(37,99,235,0.22)" stroke-dasharray="6 4"/>
            <text x="34" y="38" font-size="11" font-weight="700" fill="#3b82f6">LAN 1: 192.168.1.0/24</text>

            <rect x="590" y="18" width="350" height="320" rx="14" fill="rgba(16,185,129,0.05)" stroke="rgba(16,185,129,0.22)" stroke-dasharray="6 4"/>
            <text x="604" y="38" font-size="11" font-weight="700" fill="#10b981">LAN 2: 10.0.0.0/24</text>

            <!-- Physical Cables (L1) -->
            <line id="cable-pc-sw1" x1="100" y1="314" x2="280" y2="314" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
            <line id="cable-sw1-r1" x1="280" y1="314" x2="480" y2="314" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
            <line id="cable-r1-sw2" x1="480" y1="314" x2="680" y2="314" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
            <line id="cable-sw2-srv" x1="680" y1="314" x2="860" y2="314" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>

            <!-- Vertical Layer Buses -->
            <g id="simNodesGroup"></g>

            <!-- Moving PDU Packet Envelope -->
            <g id="movingPacket" transform="translate(100, 202)">
              <rect x="-26" y="-16" width="52" height="32" rx="8" fill="#8b5cf6" stroke="#ffffff" stroke-width="2.5" filter="url(#glow)" id="packetBg"/>
              <path d="M-22 -12 L0 3 L22 -12" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>
              <text id="packetLabel" x="0" y="12" text-anchor="middle" font-size="9" font-weight="800" fill="#ffffff">L7</text>
            </g>
          </svg>
        </div>

        <div class="grid-2">
          <!-- Left: Live PDU Envelope & Header Inspector -->
          <div class="card">
            <div class="card-header">
              <h3 class="card-title">📦 Cấu trúc Gói tin (Đóng gói / Mở gói trực tiếp)</h3>
              <span class="badge badge-neutral mono" id="simPduType">Data</span>
            </div>
            <p class="text-muted text-sm mb-3" id="simStepDesc"></p>

            <div class="mb-3">
              <div class="form-label">Phong bì lồng phong bì (Bấm vào từng lớp để xem chi tiết):</div>
              <div class="pdu-envelope-visual" id="pduEnvelopeVisual"></div>
            </div>

            <div id="simBitsBox" class="alert alert-warning mono text-sm" style="display:none;word-break:break-all;"></div>

            <div class="table-wrap">
              <table class="data-table" id="pduDetailTable">
                <thead>
                  <tr><th>Tầng / Trường</th><th>Giá trị thực tế tại bước hiện tại</th></tr>
                </thead>
                <tbody></tbody>
              </table>
            </div>
          </div>

          <!-- Right: Clickable Event Timeline -->
          <div class="card">
            <div class="card-header">
              <h3 class="card-title">🧭 Nhật ký 14 bước truyền gói tin (Event List)</h3>
              <span class="text-sm text-muted">Bấm vào bước bất kỳ để nhảy tới</span>
            </div>
            <div class="step-timeline" id="simTimeline"></div>
          </div>
        </div>

        ${options.showAI ? `
        <div class="card mt-4">
          <div class="card-header">
            <h3 class="card-title">✨ AI Packet Flow Narrator (Tùy chọn nâng cao — Mục 12)</h3>
            <span class="badge badge-primary">Mô phỏng AI có kiểm soát</span>
          </div>
          <p class="text-sm text-muted mb-3">Mô tả tình huống hoặc câu hỏi về luồng gói tin (ví dụ: <em>"Tại sao Router đổi MAC nhưng giữ nguyên IP?"</em> hoặc <em>"Khác biệt giữa HTTP và DNS?"</em>).</p>
          <div class="flex gap-2 flex-wrap mb-3">
            <input type="text" id="aiPromptInput" class="form-control" style="flex:1;min-width:240px;" placeholder="Nhập câu hỏi về luồng gói tin..." value="Tại sao khi qua Router R1 địa chỉ MAC đổi còn IP giữ nguyên?"/>
            <button class="btn btn-primary" id="aiAskBtn">Phân tích với AI</button>
            <button class="btn btn-secondary" id="aiTestFailBtn" title="Kiểm thử trạng thái khi AI không đủ dữ liệu">Thử lỗi AI</button>
          </div>
          <div id="aiResultArea"></div>
        </div>` : ""}
      `;

      drawNodes();
      bindEvents();
      updateStep(0, false);
    }

    function drawNodes() {
      const group = document.getElementById("simNodesGroup");
      if (!group) return;
      const icons = { pc: "💻", sw1: "🔀", r1: "🌐", sw2: "🔀", srv: "🖥️" };
      group.innerHTML = Object.values(NODES).map((n) => {
        const layerRects = ["L7", "L4", "L3", "L2", "L1"].map((l) => {
          const supported = n.layers.includes(l);
          const y = LAYER_Y[l];
          return `
            <g class="layer-pill" id="pill-${n.id}-${l}" opacity="${supported ? "1" : "0.18"}">
              <rect x="${n.x - 42}" y="${y - 11}" width="84" height="22" rx="5" fill="${supported ? "var(--bg-subtle)" : "transparent"}" stroke="${supported ? LAYER_COLOR[l] : "#94a3b8"}" stroke-width="1.4"/>
              <text x="${n.x}" y="${y + 4}" text-anchor="middle" font-size="10.5" font-weight="700" fill="${supported ? LAYER_COLOR[l] : "#94a3b8"}">${l} ${l === "L7" ? "App" : l === "L4" ? "Trans" : l === "L3" ? "Net" : l === "L2" ? "Link" : "Phys"}</text>
            </g>
          `;
        }).join("");

        return `
          <g class="sim-node-box" id="node-${n.id}">
            <rect class="node-card" x="${n.x - 62}" y="52" width="124" height="118" rx="12" fill="var(--bg-elevated)" stroke="var(--border-strong)" stroke-width="1.5"/>
            <text x="${n.x}" y="86" text-anchor="middle" font-size="26">${icons[n.id]}</text>
            <text x="${n.x}" y="110" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--text)">${n.label}</text>
            <text x="${n.x}" y="128" text-anchor="middle" font-size="9.5" font-family="monospace" fill="var(--primary)">${n.ip}</text>
            <text x="${n.x}" y="144" text-anchor="middle" font-size="8.8" font-family="monospace" fill="var(--text-light)">${n.mac}</text>
            <line x1="${n.x}" y1="170" x2="${n.x}" y2="314" stroke="var(--border-strong)" stroke-width="2" stroke-dasharray="3 3"/>
            ${layerRects}
          </g>
        `;
      }).join("");
    }

    function animatePacketTo(targetX, targetY, color, label, animate = true) {
      const pkt = document.getElementById("movingPacket");
      const bg = document.getElementById("packetBg");
      const txt = document.getElementById("packetLabel");
      if (!pkt) return;
      if (bg) bg.setAttribute("fill", color);
      if (txt) txt.textContent = label;

      if (!animate) {
        activePduX = targetX;
        activePduY = targetY;
        pkt.setAttribute("transform", `translate(${targetX}, ${targetY})`);
        return;
      }

      if (animFrame) cancelAnimationFrame(animFrame);
      const startX = activePduX;
      const startY = activePduY;
      const duration = 420;
      const startTime = performance.now();

      function tick(now) {
        const t = Math.min(1, (now - startTime) / duration);
        const ease = 1 - Math.pow(1 - t, 3);
        activePduX = startX + (targetX - startX) * ease;
        activePduY = startY + (targetY - startY) * ease;
        pkt.setAttribute("transform", `translate(${activePduX.toFixed(1)}, ${activePduY.toFixed(1)})`);
        if (t < 1) animFrame = requestAnimationFrame(tick);
      }
      animFrame = requestAnimationFrame(tick);
    }

    function updateStep(index, animate = true) {
      stepIndex = Math.max(0, Math.min(scenario.steps.length - 1, index));
      const st = scenario.steps[stepIndex];

      // Update header & description
      document.getElementById("simStepBadge").textContent = `Bước ${st.id} / ${scenario.steps.length}`;
      document.getElementById("simStepHeadline").textContent = st.title;
      document.getElementById("simPduType").textContent = st.pduName;
      document.getElementById("simStepDesc").textContent = st.desc;

      // Highlight active node & layer pill
      Object.keys(NODES).forEach((nid) => {
        const el = document.getElementById(`node-${nid}`);
        if (el) el.classList.toggle("active-node", nid === st.node);
        ["L7", "L4", "L3", "L2", "L1"].forEach((l) => {
          const pill = document.getElementById(`pill-${nid}-${l}`);
          if (!pill) return;
          const rect = pill.querySelector("rect");
          if (nid === st.node && l === st.layer) {
            rect.setAttribute("fill", LAYER_COLOR[l]);
            pill.querySelector("text").setAttribute("fill", "#ffffff");
          } else {
            const supported = NODES[nid].layers.includes(l);
            rect.setAttribute("fill", supported ? "var(--bg-subtle)" : "transparent");
            pill.querySelector("text").setAttribute("fill", supported ? LAYER_COLOR[l] : "#94a3b8");
          }
        });
      });

      // Highlight active cable
      ["cable-pc-sw1", "cable-sw1-r1", "cable-r1-sw2", "cable-sw2-srv"].forEach((cid) => {
        const line = document.getElementById(cid);
        if (!line) return;
        const active =
          (st.cable === "pc-sw1" && cid === "cable-pc-sw1") ||
          (st.cable === "sw1-r1" && cid === "cable-sw1-r1") ||
          (st.cable === "r1-sw2-srv" && (cid === "cable-r1-sw2" || cid === "cable-sw2-srv"));
        line.setAttribute("stroke", active ? "#ef4444" : "#94a3b8");
        line.setAttribute("stroke-width", active ? "6" : "4");
      });

      // Animate packet
      animatePacketTo(st.px, st.py, LAYER_COLOR[st.layer] || "#2563eb", st.layer, animate);

      // Render PDU Envelope visual
      const env = document.getElementById("pduEnvelopeVisual");
      const meta = {
        L2: ["ETH Header", "MAC Src/Dst", "l2"],
        L3: ["IPv4 Header", "IP Src/Dst + TTL", "l3"],
        L4: [`${scenario.cfg.transProto} Header`, `Port ${scenario.cfg.srcPort}→${scenario.cfg.dstPort}`, "l4"],
        L7: ["Payload (Data)", scenario.cfg.appProto, "l7"],
        FCS: ["FCS Trailer", "CRC-32", "l2"],
        L1: ["Physical Bits", "10101010... (Tín hiệu điện)", "l1"]
      };
      env.innerHTML = st.headers.map((h) => {
        const [title, sub, cls] = meta[h] || [h, "", "l7"];
        return `<div class="pdu-seg ${cls}"><span>${title}</span><small>${sub}</small></div>`;
      }).join("");

      // Bits box
      const bitsBox = document.getElementById("simBitsBox");
      if (st.bits) {
        bitsBox.style.display = "block";
        bitsBox.innerHTML = `<strong>Luồng bit tầng Vật lý (L1):</strong> ${st.bits}`;
      } else {
        bitsBox.style.display = "none";
      }

      // Details table
      const tbody = document.querySelector("#pduDetailTable tbody");
      const rows = [];
      Object.entries(st.details || {}).forEach(([layerKey, fields]) => {
        Object.entries(fields).forEach(([k, v]) => {
          rows.push(`<tr><td><span class="badge badge-neutral">${layerKey}</span> <strong>${k}</strong></td><td class="mono">${window.NetWizUI.escapeHtml(v)}</td></tr>`);
        });
      });
      tbody.innerHTML = rows.join("");

      // Timeline
      const tl = document.getElementById("simTimeline");
      tl.innerHTML = scenario.steps.map((item, idx) => `
        <div class="step-item ${idx === stepIndex ? "current" : idx < stepIndex ? "done" : ""}" data-step="${idx}">
          <span class="step-num">${item.id}</span>
          <div style="flex:1;min-width:0;">
            <div>${item.title}</div>
            <div class="text-muted" style="font-size:0.76rem;">${item.action}</div>
          </div>
          <span class="badge badge-neutral">${item.layer}</span>
        </div>
      `).join("");

      tl.querySelectorAll(".step-item").forEach((el) => {
        el.addEventListener("click", () => {
          stopPlay();
          updateStep(Number(el.dataset.step), true);
        });
      });

      // Buttons state
      document.getElementById("simPrevBtn").disabled = stepIndex === 0;
      document.getElementById("simNextBtn").disabled = stepIndex === scenario.steps.length - 1;
    }

    function stopPlay() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
      const btn = document.getElementById("simPlayBtn");
      if (btn) btn.textContent = "▶ Tự động chạy";
    }

    function togglePlay() {
      if (timer) {
        stopPlay();
        return;
      }
      if (stepIndex >= scenario.steps.length - 1) updateStep(0, false);
      const btn = document.getElementById("simPlayBtn");
      if (btn) btn.textContent = "⏸ Tạm dừng";
      timer = setInterval(() => {
        if (stepIndex < scenario.steps.length - 1) {
          updateStep(stepIndex + 1, true);
        } else {
          stopPlay();
          window.NetWizUI.toast("Đã hoàn tất mô phỏng 14 bước truyền gói tin!", "success");
        }
      }, speedMs);
    }

    function bindEvents() {
      document.getElementById("simProtoSelect").addEventListener("change", (e) => {
        stopPlay();
        protocol = e.target.value;
        scenario = buildScenario(protocol);
        updateStep(0, false);
        window.NetWizUI.toast(`Đã chuyển sang kịch bản ${scenario.cfg.name}`, "info");
      });

      document.getElementById("simSpeedSelect").addEventListener("change", (e) => {
        speedMs = Number(e.target.value);
        if (timer) {
          stopPlay();
          togglePlay();
        }
      });

      document.getElementById("simPrevBtn").addEventListener("click", () => {
        stopPlay();
        updateStep(stepIndex - 1, true);
      });

      document.getElementById("simNextBtn").addEventListener("click", () => {
        stopPlay();
        updateStep(stepIndex + 1, true);
      });

      document.getElementById("simResetBtn").addEventListener("click", () => {
        stopPlay();
        updateStep(0, true);
      });

      document.getElementById("simPlayBtn").addEventListener("click", togglePlay);

      if (options.showAI) {
        const askBtn = document.getElementById("aiAskBtn");
        const failBtn = document.getElementById("aiTestFailBtn");
        const input = document.getElementById("aiPromptInput");
        const out = document.getElementById("aiResultArea");

        async function runAI(forceFail = false) {
          const q = input.value.trim();
          if (!q) {
            window.NetWizUI.toast("Vui lòng nhập câu hỏi trước khi hỏi AI.", "warning");
            return;
          }
          out.innerHTML = `<div class="state-box"><div class="spinner"></div><div>AI Packet Narrator đang phân tích luồng gói tin ${protocol} tại Bước ${stepIndex + 1}...</div></div>`;
          await new Promise((r) => setTimeout(r, 650));

          if (forceFail || q.length < 6) {
            out.innerHTML = `
              <div class="alert alert-danger">
                <strong>Không đủ ngữ cảnh / AI không chắc chắn:</strong> Câu hỏi quá ngắn hoặc ngoài phạm vi kịch bản hiện tại.
                <div class="flex gap-2 mt-2 flex-wrap">
                  <button class="btn btn-sm btn-primary" id="aiRetryBtn">Thử lại</button>
                  <button class="btn btn-sm btn-secondary" id="aiEditBtn">Chỉnh sửa câu hỏi</button>
                  <button class="btn btn-sm btn-secondary" id="aiManualBtn">Xem giải thích thủ công</button>
                </div>
              </div>`;
            document.getElementById("aiRetryBtn")?.addEventListener("click", () => runAI(false));
            document.getElementById("aiEditBtn")?.addEventListener("click", () => input.focus());
            document.getElementById("aiManualBtn")?.addEventListener("click", () => {
              out.innerHTML = `<div class="alert alert-info"><strong>Chế độ thủ công:</strong> Hãy đối chiếu bảng PDU ở trên — ở bước hiện tại (Bước ${stepIndex + 1}), ${scenario.steps[stepIndex].desc}</div>`;
            });
            return;
          }

          let answer = "";
          const ql = q.toLowerCase();
          if (ql.includes("mac") || ql.includes("router") || ql.includes("ip")) {
            answer = "Khi gói tin đi qua Router R1 (Bước 8 → 9), địa chỉ <strong>IP nguồn (192.168.1.10) và IP đích (10.0.0.100) giữ nguyên</strong> vì IP định danh điểm đầu–cuối (End-to-End). Ngược lại, <strong>MAC nguồn/đích bị thay mới</strong> vì MAC chỉ có ý nghĩa trong từng chặng LAN cục bộ (Hop-by-Hop). Ngoài ra Router cũng giảm TTL từ 64 xuống 63 để chống lặp vô hạn.";
          } else if (ql.includes("switch") || ql.includes("hub")) {
            answer = "Switch SW-1 hoạt động ở <strong>Tầng 2 (Data Link)</strong>: nó đọc MAC đích để tra bảng MAC Table và đẩy khung ra đúng 1 cổng đích (Unicast), không động tới Header IP. Trong khi đó Hub chỉ ở Tầng 1 và phát quảng bá bit ra mọi cổng.";
          } else if (ql.includes("dns") || ql.includes("udp") || ql.includes("tcp")) {
            answer = "HTTP (cổng 80) và HTTPS (cổng 443) chạy trên <strong>TCP</strong> để đảm bảo tin cậy, không mất gói. Còn DNS (cổng 53) ưu tiên dùng <strong>UDP</strong> vì bản tin truy vấn nhỏ, cần tốc độ phản hồi nhanh mà không tốn thời gian bắt tay 3 bước.";
          } else {
            answer = `Ở kịch bản <strong>${scenario.cfg.name}</strong> (Bước ${stepIndex + 1}/14 — ${scenario.steps[stepIndex].action}): ${scenario.steps[stepIndex].desc}`;
          }

          await window.NetWizAPI.create("aiTutorLogs", {
            userId: window.NetWizUI.getCurrentUser().id,
            feature: "AI Packet Flow Narrator",
            prompt: q,
            response: answer.replace(/<[^>]+>/g, ""),
            confidence: "high"
          });

          out.innerHTML = `
            <div class="alert alert-success">
              <div class="flex justify-between items-center mb-2">
                <strong>🤖 Diễn giải từ AI Packet Narrator</strong>
                <span class="badge badge-success">Độ tin cậy cao</span>
              </div>
              <div>${answer}</div>
              <div class="flex gap-2 mt-3 flex-wrap">
                <button class="btn btn-sm btn-secondary" id="aiCopyBtn">Lưu vào ghi chú</button>
                <button class="btn btn-sm btn-secondary" id="aiDismissBtn">Đóng</button>
              </div>
            </div>`;
          document.getElementById("aiCopyBtn")?.addEventListener("click", () => window.NetWizUI.toast("Đã lưu nhật ký giải thích vào aiTutorLogs!", "success"));
          document.getElementById("aiDismissBtn")?.addEventListener("click", () => { out.innerHTML = ""; });
        }

        askBtn?.addEventListener("click", () => runAI(false));
        failBtn?.addEventListener("click", () => runAI(true));
      }
    }

    renderShell();
  }

  window.NetWizPacketSim = { initPacketSimulator };
})();
