(function () {
  const LAYER_HEX = {
    L7: 0x8b5cf6,
    L4: 0x3b82f6,
    L3: 0x10b981,
    L2: 0xf59e0b,
    L1: 0xef4444
  };

  const DEVICE_POS = {
    pc: { x: -8, z: 0, label: "PC-01", ip: "192.168.1.10", mac: "AA:11:22:33:44:01" },
    sw1: { x: -4, z: 0, label: "SW-1", ip: "Switch L2", mac: "BB:00:00:00:00:01" },
    r1: { x: 0, z: 0, label: "Router R1", ip: "192.168.1.1 | 10.0.0.1", mac: "CC:01 | CC:02" },
    sw2: { x: 4, z: 0, label: "SW-2", ip: "Switch L2", mac: "BB:00:00:00:00:02" },
    srv: { x: 8, z: 0, label: "WEB-SRV", ip: "10.0.0.100", mac: "DD:99:88:77:66:01" }
  };

  const INTERNAL_TABLES = {
    pc: {
      title: "Bên trong PC-01 — Bảng ARP & Giao diện mạng",
      headers: ["IP Đích", "MAC Tương ứng", "Ghi chú"],
      rows: [
        ["192.168.1.1", "CC:00:00:00:00:01", "Default Gateway (Router R1 Gi0/0)"],
        ["192.168.1.11", "AA:11:22:33:44:02", "Máy trạm PC-02 cùng LAN 1"]
      ]
    },
    sw1: {
      title: "Bên trong Switch SW-1 — Bảng MAC Table (Tầng 2)",
      headers: ["Địa chỉ MAC", "Cổng (Port)", "VLAN / Trạng thái"],
      rows: [
        ["AA:11:22:33:44:01", "Fa0/1", "VLAN 1 — Đã học (PC-01)"],
        ["CC:00:00:00:00:01", "Fa0/24", "VLAN 1 — Đường lên Router R1"]
      ]
    },
    r1: {
      title: "Bên trong Router R1 — Bảng định tuyến (Routing Table L3)",
      headers: ["Mạng đích", "Cổng ra", "Next Hop / Hành động"],
      rows: [
        ["192.168.1.0/24", "Gi0/0", "Trực tiếp (LAN 1 — MAC CC:01)"],
        ["10.0.0.0/24", "Gi0/1", "Trực tiếp (LAN 2 — MAC CC:02, TTL giảm 1)"]
      ]
    },
    sw2: {
      title: "Bên trong Switch SW-2 — Bảng MAC Table (Tầng 2)",
      headers: ["Địa chỉ MAC", "Cổng (Port)", "VLAN / Trạng thái"],
      rows: [
        ["CC:00:00:00:00:02", "Fa0/24", "VLAN 1 — Đường từ Router R1"],
        ["DD:99:88:77:66:01", "Fa0/10", "VLAN 1 — Máy chủ WEB-SRV"]
      ]
    },
    srv: {
      title: "Bên trong WEB-SRV — Các cổng dịch vụ đang lắng nghe",
      headers: ["Cổng (Port)", "Giao thức", "Tiến trình phục vụ"],
      rows: [
        ["80 / TCP", "HTTP", "nginx-web-server (Listening)"],
        ["443 / TCP", "HTTPS", "tls-gateway-1.3 (Listening)"],
        ["53 / UDP", "DNS", "bind9-resolver (Listening)"]
      ]
    }
  };

  function buildScenario(type) {
    const cfg = {
      HTTP: { name: "HTTP GET (TCP :80)", appProto: "HTTP/1.1", payload: "GET /index.html HTTP/1.1", transProto: "TCP", srcPort: 51422, dstPort: 80, isICMP: false },
      HTTPS: { name: "HTTPS TLS (TCP :443)", appProto: "HTTPS (TLS 1.3)", payload: "[Encrypted HTTP 0x9f4a...c8]", transProto: "TCP", srcPort: 52310, dstPort: 443, isICMP: false },
      DNS: { name: "DNS Query (UDP :53)", appProto: "DNS Query", payload: "Query A netwiz.edu.vn", transProto: "UDP", srcPort: 54018, dstPort: 53, isICMP: false },
      ICMP: { name: "ICMP Ping (L3)", appProto: "Ping Utility", payload: "Echo Request (Type=8, Seq=1)", transProto: "Không dùng L4", srcPort: "-", dstPort: "-", isICMP: true }
    }[type];

    const steps = [
      { id: 1, phase: 1, task: 1, node: "pc", layer: "L7", x: -8, y: 2.9, cable: -1, title: "PC-01 tạo dữ liệu ứng dụng", desc: `Ứng dụng trên PC-01 khởi tạo ${cfg.appProto}: "${cfg.payload}".`, headers: ["L7"], details: { L7: { "Giao thức": cfg.appProto, "Payload": cfg.payload } } },
      { id: 2, phase: 1, task: 1, node: "pc", layer: cfg.isICMP ? "L3" : "L4", x: -8, y: cfg.isICMP ? 2.1 : 2.5, cable: -1, title: cfg.isICMP ? "ICMP bỏ qua tầng Giao vận (L4)" : `PC-01 gắn Header ${cfg.transProto} (${cfg.srcPort} -> ${cfg.dstPort})`, desc: cfg.isICMP ? "ICMP chạy trực tiếp trên IP tầng 3 nên không gắn số cổng TCP/UDP." : `Tầng 4 bọc dữ liệu bằng Header ${cfg.transProto} với cổng nguồn ${cfg.srcPort} và cổng đích ${cfg.dstPort}.`, headers: cfg.isICMP ? ["L7"] : ["L4", "L7"], details: cfg.isICMP ? { L7: { "Loại": "ICMP Type 8" } } : { L4: { "Giao thức": cfg.transProto, "Port": `${cfg.srcPort} -> ${cfg.dstPort}` } } },
      { id: 3, phase: 1, task: 1, node: "pc", layer: "L3", x: -8, y: 2.1, cable: -1, title: "PC-01 gắn Header IPv4 (192.168.1.10 -> 10.0.0.100)", desc: "IP đích khác mạng LAN 1 nên PC-01 chọn đẩy gói tin sang Default Gateway là Router R1 (TTL = 64).", headers: cfg.isICMP ? ["L3", "L7"] : ["L3", "L4", "L7"], details: { L3: { "IP Nguồn": "192.168.1.10", "IP Đích": "10.0.0.100", "TTL": "64" } } },
      { id: 4, phase: 1, task: 1, node: "pc", layer: "L2", x: -8, y: 1.7, cable: -1, title: "PC-01 bọc khung Ethernet (MAC đích = R1)", desc: "Tầng 2 gắn MAC nguồn AA:01, MAC đích CC:01 (cổng Gi0/0 của Router R1) và mã kiểm lỗi FCS.", headers: cfg.isICMP ? ["L2", "L3", "L7", "FCS"] : ["L2", "L3", "L4", "L7", "FCS"], details: { L2: { "Src MAC": "AA:11:22:33:44:01", "Dst MAC": "CC:00:00:00:00:01 (R1)", "EtherType": "0x0800" } } },
      { id: 5, phase: 1, task: 2, node: "pc", layer: "L1", x: -6, y: 0.7, cable: 0, title: "Truyền chuỗi bit 0/1 từ PC-01 sang SW-1", desc: "Card mạng NIC mã hóa khung Ethernet thành xung điện nhị phân chạy dọc cáp đồng Cat6.", headers: ["L1"], bits: "10101010 11001100 00000000 00000001 00001000 00000000 11000000 10101000", details: { L1: { "Chặng": "PC-01 -> SW-1 (Fa0/1)", "Đơn vị": "Bits (0/1)" } } },
      { id: 6, phase: 1, task: 2, node: "sw1", layer: "L2", x: -4, y: 1.7, cable: -1, title: "Switch SW-1 tra bảng MAC Table (Tầng 2)", desc: "SW-1 đọc MAC đích CC:01, thấy nằm ở cổng Fa0/24 nối tới R1. Switch KHÔNG đọc hay sửa Header IP.", headers: cfg.isICMP ? ["L2", "L3", "L7", "FCS"] : ["L2", "L3", "L4", "L7", "FCS"], details: { L2: { "Hành động": "Unicast tới Fa0/24", "Đổi Header?": "Không đổi" } } },
      { id: 7, phase: 1, task: 2, node: "sw1", layer: "L1", x: -2, y: 0.7, cable: 1, title: "Chuyển tiếp khung từ SW-1 sang Router R1", desc: "Tín hiệu vật lý rời cổng Fa0/24 của Switch SW-1 đi vào cổng Gi0/0 của Router R1.", headers: ["L1"], bits: "11001100 00000000 00000000 00000001 10101010 00010001 00100010 00110011", details: { L1: { "Chặng": "SW-1 (Fa0/24) -> R1 (Gi0/0)" } } },
      { id: 8, phase: 2, task: 3, node: "r1", layer: "L3", x: 0, y: 2.2, cable: -1, title: "Router R1 gỡ Ethernet cũ, đọc IP & giảm TTL (64 -> 63)", desc: "R1 mở khung lên tầng 3, tra Routing Table thấy mạng 10.0.0.0/24 ra cổng Gi0/1, đồng thời giảm TTL xuống 63.", headers: cfg.isICMP ? ["L3", "L7"] : ["L3", "L4", "L7"], details: { L3: { "IP Nguồn -> Đích": "192.168.1.10 -> 10.0.0.100", "TTL": "64 -> 63", "Cổng ra": "Gi0/1" } } },
      { id: 9, phase: 2, task: 3, node: "r1", layer: "L2", x: 0, y: 1.7, cable: -1, title: "Router R1 đóng khung Ethernet MỚI cho chặng LAN 2", desc: "ĐIỂM THEN CHỐT: MAC đổi thành CC:02 -> DD:01 (WEB-SRV), còn địa chỉ IP nguồn/đích vẫn GIỮ NGUYÊN tuyệt đối.", headers: cfg.isICMP ? ["L2", "L3", "L7", "FCS"] : ["L2", "L3", "L4", "L7", "FCS"], details: { L2: { "Src MAC MỚI": "CC:00:00:00:00:02 (R1 Gi0/1)", "Dst MAC MỚI": "DD:99:88:77:66:01 (WEB-SRV)" }, L3: { "IP": "Giữ nguyên" } } },
      { id: 10, phase: 3, task: 4, node: "sw2", layer: "L1", x: 4, y: 1.2, cable: 2, title: "Truyền khung mới từ R1 qua Switch SW-2", desc: "Khung Ethernet mới đi qua mạng LAN 2; SW-2 tra bảng MAC và chuyển đúng cổng Fa0/10 tới WEB-SRV.", headers: ["L1"], bits: "11011101 10011001 10001000 01110111 11001100 00000000 00000000 00000010", details: { L2: { "Chặng": "R1 -> SW-2 -> WEB-SRV" } } },
      { id: 11, phase: 3, task: 4, node: "srv", layer: "L2", x: 8, y: 1.7, cable: 3, title: "WEB-SRV kiểm tra FCS & gỡ Header Ethernet (L2)", desc: "Quá trình Mở gói (Decapsulation) bắt đầu: khớp MAC DD:01 và FCS hợp lệ nên bóc lớp L2.", headers: cfg.isICMP ? ["L3", "L7"] : ["L3", "L4", "L7"], details: { L2: { "Trạng thái": "Khớp MAC -> Đã gỡ L2" } } },
      { id: 12, phase: 3, task: 4, node: "srv", layer: "L3", x: 8, y: 2.1, cable: -1, title: "WEB-SRV khớp IP 10.0.0.100 & gỡ Header IPv4 (L3)", desc: "Tầng Mạng xác nhận đúng địa chỉ IP đích của máy chủ và gỡ bỏ Header IPv4.", headers: cfg.isICMP ? ["L7"] : ["L4", "L7"], details: { L3: { "Trạng thái": "Khớp IP 10.0.0.100 -> Đã gỡ L3" } } },
      { id: 13, phase: 3, task: 4, node: "srv", layer: cfg.isICMP ? "L7" : "L4", x: 8, y: cfg.isICMP ? 2.9 : 2.5, cable: -1, title: cfg.isICMP ? "Tiếp nhận ICMP Echo Request" : `WEB-SRV khớp Port ${cfg.dstPort} & gỡ Header ${cfg.transProto}`, desc: cfg.isICMP ? "Hệ điều hành tiếp nhận gói Ping từ 192.168.1.10." : `Tầng Giao vận khớp cổng dịch vụ ${cfg.dstPort}, chuyển dữ liệu lên tiến trình ${cfg.appProto}.`, headers: ["L7"], details: { L4: { "Trạng thái": cfg.isICMP ? "ICMP Handler" : `Khớp Port ${cfg.dstPort}` } } },
      { id: 14, phase: 3, task: 4, node: "srv", layer: "L7", x: 8, y: 2.9, cable: -1, title: `Hoàn tất! WEB-SRV nhận trọn vẹn ${cfg.appProto}`, desc: `Dữ liệu gốc "${cfg.payload}" đã đến đích an toàn. Hãy bấm vào từng thiết bị để soi bảng MAC/Routing hoặc đổi kịch bản để so sánh!`, headers: ["L7"], details: { L7: { "Trạng thái": "200 OK / Đã tiếp nhận", "Payload gốc": cfg.payload } } }
    ];
    return { cfg, steps };
  }

  const LAB_DONE_KEY = "netwiz_lab_done_v1";
  const LAB_CONFIGS = {
    ch1: {
      chapId: 1,
      title: "Lab Chương 1: Đóng gói & Quy tắc IP / MAC qua Router",
      subtitle: "Tự bấm Tiếp theo và trả lời đúng 6 câu hỏi kiểm tra tại các chặng then chốt để mở khóa bước tiếp theo.",
      defaultProto: "HTTP",
      gates: {
        0: { q: "PC-01 vừa tạo dữ liệu HTTP ở tầng Application (L7). Khi đi xuống tầng Transport (L4), gói tin sẽ được gắn thêm Header gì và có tên PDU là gì?", opts: ["Header IPv4 → Packet", "Header TCP (cổng nguồn/đích) → Segment", "Header Ethernet (MAC) → Frame", "Chuỗi bit 0/1 → Bits"], ans: 1, exp: "Chính xác! Tầng 4 (Transport) gắn Header TCP chứa cổng nguồn/đích, tạo thành đơn vị Segment." },
        2: { q: "Tầng Network (L3) vừa gắn Header IPv4 (192.168.1.10 → 10.0.0.100, TTL = 64). Đơn vị dữ liệu (PDU) tại tầng L3 gọi là gì?", opts: ["Data", "Segment", "Packet", "Frame"], ans: 2, exp: "Chính xác! Data (L7) → Segment (L4) → Packet (L3) → Frame (L2) → Bits (L1)." },
        3: { q: "Vì WEB-SRV (10.0.0.100) nằm KHÁC mạng LAN với PC-01 (192.168.1.10), địa chỉ MAC đích trong khung Ethernet rời PC-01 là của ai?", opts: ["MAC của WEB-SRV (DD:01)", "MAC của Switch SW-1", "MAC cổng Default Gateway trên Router R1 (CC:01)", "FF:FF:FF:FF:FF:FF"], ans: 2, exp: "Chuẩn! MAC chỉ có ý nghĩa trong cùng mạng LAN, nên PC-01 phải gửi khung tới Router R1 để nhờ định tuyến." },
        5: { q: "Khung Ethernet vừa đi vào Switch SW-1 (tầng L2). Switch sẽ thực hiện hành động nào?", opts: ["Mở Header IP và giảm TTL đi 1", "Đọc MAC đích, tra MAC Table và đẩy ra cổng Fa0/24 (không sửa IP/MAC)", "Đổi địa chỉ IP nguồn sang IP của Switch", "Giải mã dữ liệu HTTP"], ans: 1, exp: "Chính xác! Switch hoạt động ở tầng 2, chỉ đọc MAC đích và không đụng vào Header IP." },
        7: { q: "Gói tin vừa tới Router R1 (tầng L3). Giá trị TTL trong IPv4 Header thay đổi như thế nào?", opts: ["Giữ nguyên 64", "Giảm từ 64 xuống 63", "Tăng từ 64 lên 65", "Đặt về 0"], ans: 1, exp: "Đúng rồi! Mỗi Router giảm TTL đi 1 để ngăn vòng lặp định tuyến vô hạn." },
        8: { q: "Router R1 đóng khung Ethernet MỚI để gửi sang LAN 2. Thông tin nào GIỮ NGUYÊN và thông tin nào ĐỔI MỚI?", opts: ["IP đổi mới, MAC giữ nguyên", "IP giữ nguyên (End-to-End), MAC đổi mới (Hop-by-Hop)", "Cả IP và MAC đều đổi mới", "Cả IP và MAC đều giữ nguyên"], ans: 1, exp: "Xuất sắc! Đây là quy tắc vàng: IP giữ nguyên suốt hành trình, MAC đổi mới qua mỗi Router." }
      }
    },
    ch3: {
      chapId: 3,
      title: "Lab Chương 3: Tầng Giao vận (TCP vs UDP)",
      subtitle: "Soi Header tầng L4 qua 14 bước và vượt qua 5 chặng kiểm tra về TCP, bắt tay 3 bước và UDP.",
      defaultProto: "HTTP",
      gates: {
        1: { q: "HTTP dùng giao thức giao vận TCP cổng 80. Kích thước tối thiểu của Header TCP là bao nhiêu byte (so với UDP cố định 8 bytes)?", opts: ["8 bytes", "16 bytes", "20 bytes", "64 bytes"], ans: 2, exp: "Chính xác! Header TCP tối thiểu 20 bytes (tối đa 60 bytes), nặng hơn UDP (8 bytes) nhưng đảm bảo độ tin cậy." },
        2: { q: "Trước khi truyền được bản tin HTTP GET, TCP thiết lập kết nối bằng trình tự bắt tay 3 bước nào?", opts: ["ACK → SYN → FIN", "SYN → SYN-ACK → ACK", "DISCOVER → OFFER → ACK", "FIN → ACK → FIN"], ans: 1, exp: "Đúng! Client gửi SYN, Server trả SYN-ACK, Client xác nhận ACK để vào trạng thái ESTABLISHED." },
        7: { q: "Khi gói tin đi qua Router R1 (không bật NAT), Router có thay đổi số hiệu cổng TCP nguồn/đích hay không?", opts: ["Có, đổi cổng đích từ 80 sang 443", "Có, đổi cổng nguồn ngẫu nhiên", "Không, Router chỉ xử lý tối đa tầng L3", "Xóa bỏ Header TCP"], ans: 2, exp: "Chuẩn! Tầng Giao vận (L4) chỉ hoạt động trên hai máy đầu cuối (end systems)." },
        12: { q: "Web Server phân kênh (demultiplex) để giao Segment TCP này vào đúng Socket dựa trên bộ thông tin nào?", opts: ["Chỉ Port đích (80)", "Bộ 2: (IP đích, Port đích)", "Bộ 4: (IP nguồn, Port nguồn, IP đích, Port đích)", "Địa chỉ MAC nguồn"], ans: 2, exp: "Chính xác! TCP hướng kết nối dùng bộ 4 để phân biệt hàng nghìn kết nối song song trên cùng cổng 80." },
        13: { q: "Nếu bạn đổi kịch bản sang DNS (UDP :53), tại sao DNS ưu tiên dùng UDP thay vì TCP?", opts: ["Vì UDP mã hóa dữ liệu tốt hơn", "Vì UDP không tốn trễ bắt tay, Header nhẹ 8 bytes và tốc độ nhanh", "Vì UDP truyền lại gói mất nhanh hơn TCP", "Vì UDP dùng được trên mạng cáp quang"], ans: 1, exp: "Xuất sắc! Truy vấn DNS thường rất ngắn và cần độ trễ thấp, nên UDP là lựa chọn tối ưu." }
      }
    }
  };

  function initPacketSimulator(containerId, options = {}) {
    const root = document.getElementById(containerId);
    if (!root) return;

    const urlLab = new URLSearchParams(location.search).get("lab");
    let labKey = LAB_CONFIGS[urlLab] ? urlLab : "ch1";
    let simMode = Boolean(options.showAI && LAB_CONFIGS[urlLab]) ? "lab" : "demo";
    let passedGates = new Set();

    let protocol = (simMode === "lab" ? LAB_CONFIGS[labKey].defaultProto : null) || options.initialProtocol || "HTTP";
    let scenario = buildScenario(protocol);
    let stepIndex = 0;
    let inspectedNode = "r1";
    let speedMult = 1;
    let timer = null;
    const I = window.NetWizUI.icon;

    root.innerHTML = `
      <div class="net-world-shell">
        ${options.showAI ? `
        <div class="lab-mode-bar mb-3" id="labModeBar">
          <div class="flex items-center gap-2 flex-wrap">
            <div class="lab-mode-switch">
              <button type="button" class="lab-mode-btn ${simMode === "demo" ? "active" : ""}" id="modeDemoBtn">Xem mô phỏng</button>
              <button type="button" class="lab-mode-btn ${simMode === "lab" ? "active" : ""}" id="modeLabBtn">Thực hành Lab</button>
            </div>
            <select id="labKeySelect" class="form-control" style="width:auto;padding:5px 10px;font-size:0.82rem;display:${simMode === "lab" ? "inline-block" : "none"};">
              <option value="ch1" ${labKey === "ch1" ? "selected" : ""}>Lab Chương 1 (OSI &amp; IP/MAC)</option>
              <option value="ch3" ${labKey === "ch3" ? "selected" : ""}>Lab Chương 3 (TCP vs UDP)</option>
            </select>
            <span class="badge badge-primary mono" id="labScoreBadge" style="display:${simMode === "lab" ? "inline-flex" : "none"};">0 / 6 chặng</span>
          </div>
          <div class="text-sm text-muted" id="labModeHint"></div>
        </div>` : ""}
        <div class="lab-stage-dark" id="labStageFrame" data-proto="${protocol}">
          <div class="lab-window-bar">
            <div class="lab-ctrl-group">
              <select id="simProtoSelect" class="lab-select" aria-label="Chọn kịch bản giao thức">
                <option value="HTTP">HTTP GET (TCP :80)</option>
                <option value="HTTPS">HTTPS TLS (TCP :443)</option>
                <option value="DNS">DNS Query (UDP :53)</option>
                <option value="ICMP">ICMP Ping (L3)</option>
              </select>
              <button type="button" class="lab-btn speed-btn" data-speed="0.5">0.5x</button>
              <button type="button" class="lab-btn is-primary speed-btn" data-speed="1">1x</button>
              <button type="button" class="lab-btn speed-btn" data-speed="2">2x</button>
            </div>
            <div class="lab-ctrl-group">
              <span class="lab-step-pill" id="simStepBadge">1 / 14</span>
              <button type="button" class="lab-btn" id="simPrevBtn">${I("prev", "svg-ico-sm")} Trước</button>
              <button type="button" class="lab-btn is-primary" id="simPlayBtn">${I("play", "svg-ico-sm")} Phát</button>
              <button type="button" class="lab-btn" id="simNextBtn">Tiếp ${I("next", "svg-ico-sm")}</button>
              <button type="button" class="lab-btn" id="simResetBtn" title="Đặt lại">${I("reset", "svg-ico-sm")}</button>
              ${options.showAI ? `<button type="button" class="lab-btn" id="simSaveSessionBtn">${I("save", "svg-ico-sm")} Lưu</button>` : ""}
              <button type="button" class="lab-btn is-primary" id="mode2dBtn">2D</button>
              <button type="button" class="lab-btn" id="mode3dBtn">3D</button>
            </div>
          </div>

          <div class="sim-stage-wrap">
            <div id="sim3dMount" class="sim-stage-canvas"></div>
            <div id="sim3dLabels" class="sim-3d-labels"></div>
            <div class="sim-3d-cam-bar" id="simCamControls" style="display:none;">
              <button type="button" class="lab-btn cam-btn" data-cam="front">Chính diện</button>
              <button type="button" class="lab-btn cam-btn" data-cam="router">Soi R1</button>
              <button type="button" class="lab-btn cam-btn" data-cam="top">Trên cao</button>
            </div>
          </div>
        </div>

        <div class="sim-subtitle-bar">
          <div class="fw-bold mb-1" id="simStepHeadline"></div>
          <div class="text-sm text-muted" id="simStepDesc"></div>
        </div>

        <div id="labGateMount"></div>

        <div class="phase-scrubber">
          <div class="phase-bar phase-1" data-jump="0">Pha 1: Đóng gói & LAN 1 (B1–B7)</div>
          <div class="phase-bar phase-2" data-jump="7">Pha 2: Định tuyến Router R1 (B8–B9)</div>
          <div class="phase-bar phase-3" data-jump="9">Pha 3: LAN 2 & Mở gói (B10–B14)</div>
        </div>
        <div class="step-dots mb-4" id="simStepDots"></div>

        <div class="thm-split">
          <div>
            <div class="card mb-3">
              <div class="card-header">
                <h3 class="card-title">${I("layers", "svg-ico-sm")} Cấu trúc Phong bì PDU (Đóng / Mở gói)</h3>
                <span class="badge badge-primary mono" id="simLayerBadge">L7</span>
              </div>
              <div class="pdu-envelope-visual mb-2" id="pduEnvelopeVisual"></div>
              <div id="simBitsBox" class="alert alert-warning mono text-sm" style="display:none;word-break:break-all;"></div>
              <div class="table-wrap">
                <table class="data-table" id="pduDetailTable">
                  <thead><tr><th>Tầng / Trường</th><th>Giá trị thực tế</th></tr></thead>
                  <tbody></tbody>
                </table>
              </div>
            </div>

            <div class="card">
              <div class="card-header">
                <h3 class="card-title">${I("eye", "svg-ico-sm")} Soi bên trong thiết bị</h3>
              </div>
              <div class="flex flex-wrap gap-2 mb-3">
                ${Object.entries(DEVICE_POS).map(([k, v]) => `<button type="button" class="btn btn-secondary btn-sm inspect-btn" data-dev="${k}">${v.label}</button>`).join("")}
              </div>
              <div id="internalInspectorBody"></div>
            </div>
          </div>

          <div>
            <div class="card mb-3">
              <div class="card-header">
                <h2 class="card-title">${I("book", "svg-ico-sm")} Hướng dẫn từng bước</h2>
              </div>
              <div id="thmTaskList"></div>
            </div>

            <div class="mini-terminal mb-3">
              <div class="flex items-center justify-between mb-2">
                <span style="color:#38bdf8;font-weight:700;">${I("terminal", "svg-ico-sm")} netwiz@pc-01:~$</span>
                <div class="flex gap-2 flex-wrap">
                  <button type="button" class="btn btn-secondary btn-sm term-quick" data-cmd="curl http://netwiz.edu.vn" style="padding:2px 8px;font-size:0.72rem;">curl</button>
                  <button type="button" class="btn btn-secondary btn-sm term-quick" data-cmd="ping 10.0.0.100" style="padding:2px 8px;font-size:0.72rem;">ping</button>
                  <button type="button" class="btn btn-secondary btn-sm term-quick" data-cmd="nslookup netwiz.edu.vn" style="padding:2px 8px;font-size:0.72rem;">nslookup</button>
                </div>
              </div>
              <div class="term-output" id="termOutput">Gõ lệnh hoặc bấm nút nhanh (curl, ping, nslookup, ipconfig) để phóng gói tin 3D.</div>
              <form id="termForm" class="term-input-row">
                <span style="color:#10b981;">&gt;</span>
                <input id="termInput" class="term-input" placeholder="ping 10.0.0.100" autocomplete="off" />
              </form>
            </div>

            ${options.showAI ? `
            <div class="card mb-3">
              <div class="card-header">
                <h3 class="card-title">${I("sparkles", "svg-ico-sm")} AI-1: Packet Flow Narrator</h3>
                <span class="badge badge-primary">Mục 12</span>
              </div>
              <div class="flex gap-2 mb-2">
                <input id="aiPromptInput" class="form-control" placeholder="Hỏi về MAC, IP, Router, TCP..." value="Tại sao Router đổi MAC nhưng giữ nguyên IP?" />
              </div>
              <div class="flex gap-2 mb-2">
                <button type="button" class="btn btn-primary btn-sm" id="aiAskBtn" style="flex:1;">Phân tích</button>
                <button type="button" class="btn btn-secondary btn-sm" id="aiTestFailBtn">Thử lỗi AI</button>
              </div>
              <div id="aiResultArea"></div>
            </div>
            <div class="card">
              <div class="card-header">
                <h3 class="card-title">${I("file", "svg-ico-sm")} Lịch sử mô phỏng & Nhật ký AI</h3>
              </div>
              <div id="simHistoryList"></div>
            </div>` : ""}
          </div>
        </div>
      </div>
    `;

    function isSoftwareWebGL() {
      try {
        const c = document.createElement("canvas");
        const gl = c.getContext("webgl") || c.getContext("experimental-webgl");
        if (!gl) return true;
        const dbg = gl.getExtension("WEBGL_debug_renderer_info");
        if (!dbg) return false;
        const name = String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || "").toLowerCase();
        return /swiftshader|llvmpipe|software|basic render|mesa offscreen/.test(name);
      } catch {
        return true;
      }
    }

    let stageCtrl = null;
    let renderMode = "2d";

    function mountStage(mode) {
      const mount = document.getElementById("sim3dMount");
      const labels = document.getElementById("sim3dLabels");
      const camCtrl = document.getElementById("simCamControls");
      if (stageCtrl && stageCtrl.dispose) stageCtrl.dispose();
      mount.innerHTML = "";
      labels.innerHTML = "";

      if (mode === "3d" && window.THREE) {
        renderMode = "3d";
        camCtrl.style.display = "flex";
        stageCtrl = initThreeScene("sim3dMount", (devKey) => { inspectedNode = devKey; renderInspector(); });
      } else {
        renderMode = "2d";
        camCtrl.style.display = "none";
        stageCtrl = init2dStage("sim3dMount", (devKey) => { inspectedNode = devKey; renderInspector(); });
      }
      document.getElementById("mode2dBtn").classList.toggle("is-primary", renderMode === "2d");
      document.getElementById("mode3dBtn").classList.toggle("is-primary", renderMode === "3d");
      if (stageCtrl) stageCtrl.setTarget(scenario.steps[stepIndex], scenario.cfg);
    }

    document.getElementById("mode2dBtn").addEventListener("click", () => mountStage("2d"));
    document.getElementById("mode3dBtn").addEventListener("click", () => {
      if (!window.THREE) { window.NetWizUI.toast("Cần kết nối mạng để tải Three.js 3D.", "warning"); return; }
      mountStage("3d");
    });

    mountStage("2d");

    async function renderHistory() {
      const box = document.getElementById("simHistoryList");
      if (!box) return;
      try {
        const logs = (await window.NetWizAPI.getAll("aiTutorLogs")).slice(-6).reverse();
        if (!logs.length) {
          box.innerHTML = `<div class="text-sm text-muted">Chưa có phiên mô phỏng nào được lưu.</div>`;
          return;
        }
        box.innerHTML = logs.map((l) => `
          <div style="padding:8px 0;border-bottom:1px solid var(--border);display:flex;justify-content:space-between;gap:8px;align-items:flex-start;">
            <div class="text-sm">
              <span class="badge badge-neutral">${window.NetWizUI.escapeHtml(l.feature)}</span>
              <div class="fw-bold mt-1">${window.NetWizUI.escapeHtml(l.prompt)}</div>
              <div class="text-muted" style="font-size:0.78rem;">${window.NetWizUI.formatDate(l.createdAt)}</div>
            </div>
            <button type="button" class="btn btn-secondary btn-sm" data-del-log="${l.id}" title="Xóa">${I("trash", "svg-ico-sm")}</button>
          </div>`).join("");
        box.querySelectorAll("[data-del-log]").forEach((btn) => {
          btn.addEventListener("click", async () => {
            await window.NetWizAPI.remove("aiTutorLogs", btn.dataset.delLog);
            window.NetWizUI.toast("Đã xóa bản ghi nhật ký.", "info");
            renderHistory();
          });
        });
      } catch {
        window.NetWizUI.renderError(box, renderHistory);
      }
    }

    document.getElementById("simSaveSessionBtn")?.addEventListener("click", async () => {
      const st = scenario.steps[stepIndex];
      await window.NetWizAPI.create("aiTutorLogs", {
        userId: window.NetWizUI.getCurrentUser().id,
        feature: "Simulation Session",
        prompt: `Phiên ${scenario.cfg.name} — Bước ${st.id}/14`,
        response: st.desc,
        confidence: "high"
      });
      window.NetWizUI.toast(`Đã lưu phiên ${protocol} tại Bước ${st.id}!`, "success");
      renderHistory();
    });

    renderHistory();

    function renderInspector() {
      const data = INTERNAL_TABLES[inspectedNode] || INTERNAL_TABLES.r1;
      root.querySelectorAll(".inspect-btn").forEach((b) => {
        b.classList.toggle("btn-primary", b.dataset.dev === inspectedNode);
        b.classList.toggle("btn-secondary", b.dataset.dev !== inspectedNode);
      });
      document.getElementById("internalInspectorBody").innerHTML = `
        <div class="text-sm fw-bold mb-2" style="color:var(--primary)">${data.title}</div>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr>${data.headers.map((h) => `<th>${h}</th>`).join("")}</tr></thead>
            <tbody>${data.rows.map((r) => `<tr>${r.map((c, idx) => `<td class="${idx < 2 ? "mono text-sm" : "text-sm text-muted"}">${c}</td>`).join("")}</tr>`).join("")}</tbody>
          </table>
        </div>
      `;
    }

    function updateStep(index) {
      stepIndex = Math.max(0, Math.min(scenario.steps.length - 1, index));
      const st = scenario.steps[stepIndex];
      inspectedNode = st.node;
      renderInspector();

      document.getElementById("simStepBadge").textContent = `${st.id} / ${scenario.steps.length}`;
      document.getElementById("simStepHeadline").textContent = `Bước ${st.id}: ${st.title}`;
      document.getElementById("simStepDesc").textContent = st.desc;
      document.getElementById("simLayerBadge").textContent = st.layer;

      const tasks = [
        { id: 1, title: "Task 1: Đóng gói tại PC-01", meta: "Ẩn dụ: Cho thư vào 3 lớp phong bì lồng nhau (Cổng → IP → MAC).", jump: 0 },
        { id: 2, title: "Task 2: Chuyển mạch qua Switch SW-1", meta: "Ẩn dụ: Bảo vệ tòa nhà chỉ xem số phòng (MAC), không mở phong bì.", jump: 4 },
        { id: 3, title: "Task 3: Định tuyến tại Router R1", meta: "Ẩn dụ: Bưu cục trung tâm thay phong bì chặng mới (MAC), giữ địa chỉ nhà đích (IP).", jump: 7 },
        { id: 4, title: "Task 4: Mở gói tại WEB-SRV", meta: "Ẩn dụ: Người nhận bóc từng lớp phong bì để đọc nội dung lá thư gốc.", jump: 9 }
      ];
      document.getElementById("thmTaskList").innerHTML = tasks.map((t) => {
        const isDone = st.task > t.id || (st.id === 14 && t.id === 4);
        const isCur = st.task === t.id;
        return `
          <div class="thm-task-card ${isCur ? "active" : ""} ${isDone ? "done" : ""}" data-tjump="${t.jump}">
            <div class="flex justify-between items-center mb-1">
              <strong class="text-sm">${t.title}</strong>
              ${isDone ? `<span class="badge badge-success">Xong</span>` : isCur ? `<span class="badge badge-primary">Đang học</span>` : `<span class="badge badge-neutral">Chờ</span>`}
            </div>
            <div class="text-muted" style="font-size:0.78rem;">${t.meta}</div>
          </div>
        `;
      }).join("");
      root.querySelectorAll("[data-tjump]").forEach((el) => {
        el.addEventListener("click", () => { stopPlay(); safeJump(Number(el.dataset.tjump)); });
      });

      root.querySelectorAll(".phase-bar").forEach((b, idx) => b.classList.toggle("active", st.phase === idx + 1));

      const dotsEl = document.getElementById("simStepDots");
      dotsEl.innerHTML = scenario.steps.map((s, i) => `<div class="step-dot ${i < stepIndex ? "done" : i === stepIndex ? "current" : ""}" title="Bước ${s.id}: ${s.title}" data-sdot="${i}"></div>`).join("");
      dotsEl.querySelectorAll("[data-sdot]").forEach((d) => d.addEventListener("click", () => { stopPlay(); safeJump(Number(d.dataset.sdot)); }));

      const meta = {
        L2: ["ETH", "MAC Src/Dst", "l2"],
        L3: ["IPv4", "IP + TTL", "l3"],
        L4: [scenario.cfg.transProto, `Port ${scenario.cfg.dstPort}`, "l4"],
        L7: ["DATA", scenario.cfg.appProto, "l7"],
        FCS: ["FCS", "CRC-32", "l2"],
        L1: ["BITS", "Tín hiệu vật lý", "l1"]
      };
      document.getElementById("pduEnvelopeVisual").innerHTML = st.headers.map((h) => {
        const [a, b, c] = meta[h];
        return `<div class="pdu-seg ${c}"><span>${a}</span><small>${b}</small></div>`;
      }).join("");

      const bitsBox = document.getElementById("simBitsBox");
      if (st.bits) {
        bitsBox.style.display = "block";
        bitsBox.textContent = `Bits L1: ${st.bits}`;
      } else {
        bitsBox.style.display = "none";
      }

      const rows = [];
      Object.entries(st.details || {}).forEach(([lk, obj]) => {
        Object.entries(obj).forEach(([k, v]) => {
          rows.push(`<tr><td class="text-sm"><span class="badge badge-neutral">${lk}</span> ${k}</td><td class="mono text-sm">${window.NetWizUI.escapeHtml(v)}</td></tr>`);
        });
      });
      document.querySelector("#pduDetailTable tbody").innerHTML = rows.join("");

      document.getElementById("simPrevBtn").disabled = stepIndex === 0;
      const activeLab = LAB_CONFIGS[labKey];
      const gateLocked = simMode === "lab" && activeLab && activeLab.gates[stepIndex] && !passedGates.has(stepIndex);
      document.getElementById("simNextBtn").disabled = stepIndex === scenario.steps.length - 1 || gateLocked;

      const playBtn = document.getElementById("simPlayBtn");
      if (playBtn) {
        playBtn.style.opacity = simMode === "lab" ? "0.5" : "1";
        playBtn.title = simMode === "lab" ? "Chế độ Thực hành không tự phát — hãy đi từng bước" : "Phát tự động";
      }

      renderLabGate();
      if (stageCtrl) stageCtrl.setTarget(st, scenario.cfg);
    }

    function firstUnpassedGateBefore(targetIdx) {
      if (simMode !== "lab") return -1;
      const gates = Object.keys(LAB_CONFIGS[labKey].gates).map(Number).sort((a, b) => a - b);
      for (const g of gates) {
        if (g < targetIdx && !passedGates.has(g)) return g;
      }
      return -1;
    }

    function safeJump(targetIdx) {
      const blocker = firstUnpassedGateBefore(targetIdx);
      if (blocker !== -1) {
        window.NetWizUI.toast(`Hãy trả lời đúng câu hỏi chặng ở Bước ${blocker + 1} trước khi đi tiếp!`, "warning");
        updateStep(blocker);
        return;
      }
      updateStep(targetIdx);
    }

    function renderLabGate() {
      const gateEl = document.getElementById("labGateMount");
      const scoreEl = document.getElementById("labScoreBadge");
      const hintEl = document.getElementById("labModeHint");
      const selEl = document.getElementById("labKeySelect");
      const demoBtn = document.getElementById("modeDemoBtn");
      const labBtn = document.getElementById("modeLabBtn");
      if (!gateEl) return;

      if (demoBtn) demoBtn.classList.toggle("active", simMode === "demo");
      if (labBtn) labBtn.classList.toggle("active", simMode === "lab");
      if (selEl) selEl.style.display = simMode === "lab" ? "inline-block" : "none";

      if (simMode !== "lab") {
        if (scoreEl) scoreEl.style.display = "none";
        if (hintEl) hintEl.textContent = "Đang ở chế độ Xem mô phỏng (có thể bấm Phát để chạy tự động 14 bước).";
        gateEl.innerHTML = "";
        return;
      }

      const lab = LAB_CONFIGS[labKey];
      const totalGates = Object.keys(lab.gates).length;
      if (scoreEl) {
        scoreEl.style.display = "inline-flex";
        scoreEl.textContent = `${passedGates.size} / ${totalGates} chặng`;
        scoreEl.className = `badge mono ${passedGates.size === totalGates ? "badge-success" : "badge-primary"}`;
      }
      if (hintEl) {
        hintEl.innerHTML = `<strong>${lab.title}</strong> · <a href="student-lessons.html?chapter=${lab.chapId}&tab=lab">Về phiếu Lab</a>`;
      }

      const gate = lab.gates[stepIndex];
      if (!gate) {
        gateEl.innerHTML = passedGates.size === totalGates
          ? `<div class="alert alert-success mt-2 mb-3"><strong>Hoàn thành ${lab.title}!</strong> Bạn đã vượt qua tất cả ${totalGates}/${totalGates} chặng kiểm tra. <a href="student-lessons.html?chapter=${lab.chapId}&tab=quiz" class="fw-bold">Làm Quiz Chương ${lab.chapId} →</a></div>`
          : "";
        return;
      }

      const isPassed = passedGates.has(stepIndex);
      gateEl.innerHTML = `
        <div class="lab-gate-card ${isPassed ? "passed" : ""}">
          <div class="flex justify-between items-center gap-2 mb-2">
            <span class="badge ${isPassed ? "badge-success" : "badge-warning"}">${isPassed ? "Đã mở khóa chặng ✓" : `Câu hỏi chặng — Bước ${stepIndex + 1}`}</span>
            <span class="text-sm text-muted">Trả lời đúng để mở khóa nút <strong>Tiếp</strong></span>
          </div>
          <div class="fw-bold mb-2">${gate.q}</div>
          <div class="lab-gate-opts">
            ${gate.opts.map((opt, oi) => {
              const letter = String.fromCharCode(65 + oi);
              return `<button type="button" class="checkpoint-opt ${isPassed && oi === gate.ans ? "correct" : ""}" data-gateopt="${oi}" ${isPassed ? "disabled" : ""}><strong>${letter}.</strong> ${opt}</button>`;
            }).join("")}
          </div>
          <div class="text-sm mt-2" id="labGateFeedback" style="display:${isPassed ? "block" : "none"};color:var(--success);">${isPassed ? gate.exp : ""}</div>
        </div>`;

      if (!isPassed) {
        gateEl.querySelectorAll("[data-gateopt]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const oi = Number(btn.dataset.gateopt);
            const fb = document.getElementById("labGateFeedback");
            if (oi === gate.ans) {
              passedGates.add(stepIndex);
              if (passedGates.size === totalGates) {
                try {
                  const doneMap = JSON.parse(localStorage.getItem(LAB_DONE_KEY) || "{}");
                  doneMap[lab.chapId] = true;
                  localStorage.setItem(LAB_DONE_KEY, JSON.stringify(doneMap));
                } catch {}
                window.NetWizUI.toast(`Chúc mừng! Bạn đã hoàn thành ${lab.title}!`, "success");
              } else {
                window.NetWizUI.toast("Chính xác! Đã mở khóa bước tiếp theo.", "success");
              }
              updateStep(stepIndex);
            } else {
              btn.classList.add("wrong");
              fb.style.display = "block";
              fb.style.color = "var(--danger)";
              fb.textContent = "Chưa chính xác. Hãy đọc kỹ mô tả bước và bảng Phong bì PDU ở bên dưới rồi thử lại!";
            }
          });
        });
      }
    }

    function stopPlay() {
      if (timer) { clearInterval(timer); timer = null; }
      const btn = document.getElementById("simPlayBtn");
      if (btn) btn.innerHTML = `${I("play", "svg-ico-sm")} Phát`;
    }

    function togglePlay() {
      if (simMode === "lab") {
        window.NetWizUI.toast("Đang ở chế độ Thực hành — hãy tự bấm Tiếp và trả lời câu hỏi chặng!", "info");
        return;
      }
      if (timer) { stopPlay(); return; }
      if (stepIndex >= scenario.steps.length - 1) updateStep(0);
      const btn = document.getElementById("simPlayBtn");
      if (btn) btn.innerHTML = `${I("pause", "svg-ico-sm")} Dừng`;
      timer = setInterval(() => {
        if (stepIndex < scenario.steps.length - 1) updateStep(stepIndex + 1);
        else { stopPlay(); window.NetWizUI.toast("Đã hoàn tất 14 bước mô phỏng gói tin!", "success"); }
      }, Math.round(1400 / speedMult));
    }

    function runCommand(cmdRaw) {
      const cmd = cmdRaw.trim().toLowerCase();
      const out = document.getElementById("termOutput");
      let msg = "";
      if (cmd.startsWith("ping")) {
        protocol = "ICMP";
        msg = `$ ${cmdRaw}<br/>Pinging 10.0.0.100 with 32 bytes of data... Đã chuyển sang kịch bản ICMP.`;
      } else if (cmd.startsWith("curl https")) {
        protocol = "HTTPS";
        msg = `$ ${cmdRaw}<br/>TLS 1.3 handshake initiated... Đã chuyển sang kịch bản HTTPS.`;
      } else if (cmd.startsWith("curl")) {
        protocol = "HTTP";
        msg = `$ ${cmdRaw}<br/>GET /index.html HTTP/1.1... Đã chuyển sang kịch bản HTTP.`;
      } else if (cmd.startsWith("nslookup")) {
        protocol = "DNS";
        msg = `$ ${cmdRaw}<br/>Server: 10.0.0.100 · Query A netwiz.edu.vn... Đã chuyển sang kịch bản DNS.`;
      } else if (cmd === "ipconfig") {
        out.innerHTML = `$ ipconfig<br/>IPv4: 192.168.1.10 · Mask: 255.255.255.0 · Gateway: 192.168.1.1`;
        return;
      } else {
        out.innerHTML = `$ ${window.NetWizUI.escapeHtml(cmdRaw)}<br/>Lệnh hỗ trợ: ping 10.0.0.100, curl http://netwiz.edu.vn, nslookup netwiz.edu.vn, ipconfig`;
        return;
      }
      out.innerHTML = msg;
      document.getElementById("simProtoSelect").value = protocol;
      document.getElementById("labStageFrame")?.setAttribute("data-proto", protocol);
      scenario = buildScenario(protocol);
      stopPlay();
      updateStep(0);
      if (simMode === "demo") togglePlay();
    }

    document.getElementById("modeDemoBtn")?.addEventListener("click", () => {
      simMode = "demo";
      stopPlay();
      updateStep(stepIndex);
    });
    document.getElementById("modeLabBtn")?.addEventListener("click", () => {
      simMode = "lab";
      stopPlay();
      passedGates = new Set();
      updateStep(0);
    });
    document.getElementById("labKeySelect")?.addEventListener("change", (e) => {
      labKey = e.target.value;
      passedGates = new Set();
      protocol = LAB_CONFIGS[labKey].defaultProto;
      document.getElementById("simProtoSelect").value = protocol;
      document.getElementById("labStageFrame")?.setAttribute("data-proto", protocol);
      scenario = buildScenario(protocol);
      stopPlay();
      updateStep(0);
    });
    document.getElementById("simProtoSelect").addEventListener("change", (e) => {
      protocol = e.target.value;
      scenario = buildScenario(protocol);
      document.getElementById("labStageFrame")?.setAttribute("data-proto", protocol);
      stopPlay();
      updateStep(0);
    });
    document.getElementById("simPrevBtn").addEventListener("click", () => { stopPlay(); updateStep(stepIndex - 1); });
    document.getElementById("simNextBtn").addEventListener("click", () => { stopPlay(); safeJump(stepIndex + 1); });
    document.getElementById("simResetBtn").addEventListener("click", () => { stopPlay(); passedGates = new Set(); updateStep(0); });
    document.getElementById("simPlayBtn").addEventListener("click", togglePlay);

    root.querySelectorAll(".speed-btn").forEach((b) => {
      b.addEventListener("click", () => {
        speedMult = Number(b.dataset.speed);
        root.querySelectorAll(".speed-btn").forEach((x) => x.classList.toggle("is-primary", x === b));
        if (timer) { stopPlay(); togglePlay(); }
      });
    });

    root.querySelectorAll(".phase-bar").forEach((b) => {
      b.addEventListener("click", () => { stopPlay(); safeJump(Number(b.dataset.jump)); });
    });

    root.querySelectorAll(".inspect-btn").forEach((b) => {
      b.addEventListener("click", () => { inspectedNode = b.dataset.dev; renderInspector(); });
    });

    root.querySelectorAll(".cam-btn").forEach((b) => {
      b.addEventListener("click", () => stageCtrl && stageCtrl.setCamera && stageCtrl.setCamera(b.dataset.cam));
    });

    root.querySelectorAll(".term-quick").forEach((b) => {
      b.addEventListener("click", () => runCommand(b.dataset.cmd));
    });

    document.getElementById("termForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const inp = document.getElementById("termInput");
      if (inp.value.trim()) runCommand(inp.value);
      inp.value = "";
    });

    if (options.showAI) {
      const input = document.getElementById("aiPromptInput");
      const out = document.getElementById("aiResultArea");
      async function runAI(forceFail) {
        const q = input.value.trim();
        out.innerHTML = `<div class="state-box" style="padding:16px;"><div class="spinner"></div><div class="text-sm">Đang phân tích...</div></div>`;
        await new Promise((r) => setTimeout(r, 500));
        if (forceFail || q.length < 6) {
          out.innerHTML = `<div class="alert alert-danger text-sm"><strong>AI không đủ dữ liệu:</strong> Vui lòng mô tả cụ thể hơn.<div class="flex gap-2 mt-2"><button type="button" class="btn btn-primary btn-sm" id="aiRetry">Thử lại</button><button type="button" class="btn btn-secondary btn-sm" id="aiManual">Xem thủ công</button></div></div>`;
          document.getElementById("aiRetry")?.addEventListener("click", () => runAI(false));
          document.getElementById("aiManual")?.addEventListener("click", () => { out.innerHTML = `<div class="alert alert-info text-sm">${scenario.steps[stepIndex].desc}</div>`; });
          return;
        }
        const ql = q.toLowerCase();
        let ans = scenario.steps[stepIndex].desc;
        if (ql.includes("mac") || ql.includes("router")) ans = "IP định danh điểm đầu-cuối (End-to-End) nên giữ nguyên; MAC định danh từng chặng LAN cục bộ (Hop-by-Hop) nên Router R1 phải thay MAC mới và giảm TTL từ 64 xuống 63.";
        else if (ql.includes("switch")) ans = "Switch hoạt động ở Tầng 2, chỉ đọc địa chỉ MAC đích để tra MAC Table và chuyển khung ra đúng 1 cổng.";
        else if (ql.includes("tcp") || ql.includes("udp") || ql.includes("dns")) ans = "HTTP/HTTPS dùng TCP để đảm bảo tin cậy; DNS ưu tiên UDP vì gói truy vấn nhỏ và cần tốc độ phản hồi nhanh.";
        out.innerHTML = `<div class="alert alert-success text-sm"><strong>Phân tích AI:</strong> ${ans}</div>`;
        await window.NetWizAPI.create("aiTutorLogs", {
          userId: window.NetWizUI.getCurrentUser().id,
          feature: "AI Packet Flow Narrator",
          prompt: q,
          response: ans,
          confidence: "high"
        });
        renderHistory();
      }
      document.getElementById("aiAskBtn")?.addEventListener("click", () => runAI(false));
      document.getElementById("aiTestFailBtn")?.addEventListener("click", () => runAI(true));
    }

    updateStep(0);
  }

  function formatPktTag(st, cfg) {
    if (st.layer === "L7") return `L7 · ${(cfg?.appProto || "HTTP").split(" ")[0]}`;
    if (st.layer === "L4") return `L4 · ${cfg?.isICMP ? "ICMP" : (cfg?.transProto || "TCP")}`;
    if (st.layer === "L3") return "L3 · IPv4";
    if (st.layer === "L2") return "L2 · ETH";
    return "L1 · BITS";
  }

  function init2dStage(mountId, onSelectDevice) {
    const mount = document.getElementById(mountId);
    const LAYER_CSS = { L7: "#8b5cf6", L4: "#3b82f6", L3: "#10b981", L2: "#f59e0b", L1: "#ef4444" };
    const LAYER_Y = { L7: 196, L4: 228, L3: 260, L2: 292, L1: 324 };
    const NODES_2D = [
      { key: "pc", x: 112, label: "PC-01", ip: "192.168.1.10", col: "#3b82f6", layers: ["L7", "L4", "L3", "L2", "L1"] },
      { key: "sw1", x: 304, label: "SW-1", ip: "Switch L2", col: "#f59e0b", layers: ["L2", "L1"] },
      { key: "r1", x: 500, label: "Router R1", ip: "192.168.1.1 | 10.0.0.1", col: "#10b981", layers: ["L3", "L2", "L1"] },
      { key: "sw2", x: 696, label: "SW-2", ip: "Switch L2", col: "#f59e0b", layers: ["L2", "L1"] },
      { key: "srv", x: 888, label: "WEB-SRV", ip: "10.0.0.100", col: "#8b5cf6", layers: ["L7", "L4", "L3", "L2", "L1"] }
    ];

    function devGlyph(key) {
      if (key === "pc") return '<rect x="-16" y="-14" width="32" height="21" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><line x1="-9" y1="12" x2="9" y2="12" stroke="currentColor" stroke-width="2"/><line x1="0" y1="7" x2="0" y2="12" stroke="currentColor" stroke-width="2"/>';
      if (key === "r1") return '<circle cx="0" cy="-2" r="13" fill="none" stroke="currentColor" stroke-width="2"/><path d="M-7 -2h14M0 -9v14" stroke="currentColor" stroke-width="2"/>';
      if (key === "srv") return '<rect x="-12" y="-15" width="24" height="28" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><line x1="-7" y1="-7" x2="7" y2="-7" stroke="currentColor" stroke-width="2"/><line x1="-7" y1="-1" x2="7" y2="-1" stroke="currentColor" stroke-width="2"/><line x1="-7" y1="5" x2="7" y2="5" stroke="currentColor" stroke-width="2"/>';
      return '<rect x="-18" y="-9" width="36" height="16" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="-10" cy="-1" r="1.8" fill="currentColor"/><circle cx="-3" cy="-1" r="1.8" fill="currentColor"/><circle cx="4" cy="-1" r="1.8" fill="currentColor"/><circle cx="11" cy="-1" r="1.8" fill="currentColor"/>';
    }

    mount.innerHTML = `
      <svg class="sim-2d-svg" viewBox="0 0 1000 368" role="img" aria-label="Sơ đồ mô phỏng luồng gói tin 2D">
        <rect x="26" y="18" width="364" height="332" rx="16" fill="rgba(59,130,246,0.06)" stroke="rgba(96,165,250,0.22)" stroke-width="1"/>
        <text x="44" y="40" font-size="10.5" font-weight="700" font-family="monospace" fill="#60a5fa">LAN 1 · 192.168.1.0/24</text>
        <rect x="610" y="18" width="364" height="332" rx="16" fill="rgba(16,185,129,0.06)" stroke="rgba(52,211,153,0.22)" stroke-width="1"/>
        <text x="628" y="40" font-size="10.5" font-weight="700" font-family="monospace" fill="#34d399">LAN 2 · 10.0.0.0/24</text>

        <line id="c2d-0" x1="156" y1="324" x2="260" y2="324" stroke="#334155" stroke-width="3.5" stroke-linecap="round"/>
        <line id="c2d-1" x1="348" y1="324" x2="456" y2="324" stroke="#334155" stroke-width="3.5" stroke-linecap="round"/>
        <line id="c2d-2" x1="544" y1="324" x2="652" y2="324" stroke="#334155" stroke-width="3.5" stroke-linecap="round"/>
        <line id="c2d-3" x1="740" y1="324" x2="844" y2="324" stroke="#334155" stroke-width="3.5" stroke-linecap="round"/>

        <text x="208" y="342" text-anchor="middle" font-size="9.5" font-family="monospace" fill="#94a3b8">NIC ↔ Fa0/1</text>
        <text x="402" y="342" text-anchor="middle" font-size="9.5" font-family="monospace" fill="#94a3b8">Fa0/24 ↔ Gi0/0</text>
        <text x="598" y="342" text-anchor="middle" font-size="9.5" font-family="monospace" fill="#94a3b8">Gi0/1 ↔ Fa0/24</text>
        <text x="792" y="342" text-anchor="middle" font-size="9.5" font-family="monospace" fill="#94a3b8">Fa0/10 ↔ NIC</text>

        ${NODES_2D.map((n) => {
          const topLayerY = LAYER_Y[n.layers[0]] - 12;
          return `
          <g class="sim-2d-node" data-n2d="${n.key}">
            <line x1="${n.x}" y1="162" x2="${n.x}" y2="${topLayerY}" stroke="rgba(148,163,184,0.28)" stroke-width="2" stroke-dasharray="3 3"/>
            <rect id="box2d-${n.key}" x="${n.x - 66}" y="58" width="132" height="104" rx="12" fill="#162032" stroke="rgba(148,163,184,0.22)" stroke-width="1.5"/>
            <circle cx="${n.x + 52}" cy="72" r="3.2" fill="#10b981"/>
            <g transform="translate(${n.x}, 92)" style="color:${n.col}">${devGlyph(n.key)}</g>
            <text x="${n.x}" y="128" text-anchor="middle" font-size="12.5" font-weight="700" fill="#f8fafc">${n.label}</text>
            <text x="${n.x}" y="146" text-anchor="middle" font-size="9.2" font-family="monospace" fill="#94a3b8">${n.ip}</text>
            ${n.layers.map((l) => `
              <g>
                <rect id="p2d-${n.key}-${l}" x="${n.x - 42}" y="${LAYER_Y[l] - 12}" width="84" height="24" rx="6" fill="#111827" stroke="rgba(148,163,184,0.22)" stroke-width="1"/>
                <text id="t2d-${n.key}-${l}" x="${n.x}" y="${LAYER_Y[l] + 4}" text-anchor="middle" font-size="10.5" font-weight="700" fill="${LAYER_CSS[l]}">${l}</text>
              </g>`).join("")}
          </g>`;
        }).join("")}

        <g id="pkt2d" class="sim-2d-pkt" style="transform:translate(112px,196px)">
          <rect id="pkt2dBg" x="-48" y="-15" width="96" height="30" rx="8" fill="#8b5cf6" stroke="#ffffff" stroke-width="2"/>
          <text id="pkt2dTxt" x="0" y="4" text-anchor="middle" font-size="10" font-family="monospace" font-weight="700" fill="#ffffff">L7 · HTTP</text>
        </g>
      </svg>
    `;

    mount.querySelectorAll("[data-n2d]").forEach((g) => {
      g.addEventListener("click", () => onSelectDevice(g.dataset.n2d));
    });

    const mapX = { pc: 112, sw1: 304, r1: 500, sw2: 696, srv: 888 };
    return {
      setTarget(st, cfg) {
        const px = st.cable === 0 ? 208 : st.cable === 1 ? 402 : st.cable === 2 ? 598 : st.cable === 3 ? 792 : (mapX[st.node] || 500);
        const py = LAYER_Y[st.layer] || 260;
        const col = LAYER_CSS[st.layer] || "#6366f1";
        const pkt = document.getElementById("pkt2d");
        const bg = document.getElementById("pkt2dBg");
        const txt = document.getElementById("pkt2dTxt");
        if (pkt) pkt.style.transform = `translate(${px}px, ${py}px)`;
        if (bg) bg.setAttribute("fill", col);
        if (txt) txt.textContent = formatPktTag(st, cfg);

        NODES_2D.forEach((n) => {
          const box = document.getElementById(`box2d-${n.key}`);
          if (box) {
            box.setAttribute("stroke", n.key === st.node ? n.col : "rgba(148,163,184,0.22)");
            box.setAttribute("stroke-width", n.key === st.node ? "2.6" : "1.4");
          }
          n.layers.forEach((l) => {
            const p = document.getElementById(`p2d-${n.key}-${l}`);
            const t = document.getElementById(`t2d-${n.key}-${l}`);
            if (!p || !t) return;
            const active = n.key === st.node && l === st.layer;
            p.setAttribute("fill", active ? LAYER_CSS[l] : "#111827");
            p.setAttribute("stroke", active ? LAYER_CSS[l] : "rgba(148,163,184,0.22)");
            t.setAttribute("fill", active ? "#ffffff" : LAYER_CSS[l]);
          });
        });

        for (let i = 0; i < 4; i++) {
          const line = document.getElementById(`c2d-${i}`);
          if (line) {
            line.setAttribute("stroke", i === st.cable ? "#38bdf8" : "#334155");
            line.setAttribute("stroke-width", i === st.cable ? "5" : "3.5");
          }
        }
      },
      dispose() {}
    };
  }

  function initThreeScene(mountId, onSelectDevice) {
    const mount = document.getElementById(mountId);
    const labelLayer = document.getElementById("sim3dLabels");
    const LAYER_CSS = { L7: "#8b5cf6", L4: "#3b82f6", L3: "#10b981", L2: "#f59e0b", L1: "#ef4444" };

    const getSize = () => ({ w: Math.max(320, mount.clientWidth || 960), h: Math.max(280, mount.clientHeight || 440) });
    let { w, h } = getSize();

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, w / h, 0.1, 140);
    let camTheta = 0;
    let camPhi = 0.44;
    let camRadius = w < 700 ? 28 : 22.5;
    let camLookX = 0;

    const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: "high-performance" });
    renderer.setSize(w, h);
    renderer.setPixelRatio(1);
    mount.appendChild(renderer.domElement);

    const grid = new THREE.GridHelper(32, 24, 0x38bdf8, 0x1e3a5f);
    grid.position.y = -0.02;
    scene.add(grid);

    const lan1Pad = new THREE.Mesh(
      new THREE.PlaneGeometry(8.6, 5.2),
      new THREE.MeshBasicMaterial({ color: 0x3b82f6, transparent: true, opacity: 0.12, side: THREE.DoubleSide })
    );
    lan1Pad.rotation.x = -Math.PI / 2;
    lan1Pad.position.set(-6, 0, 0);
    scene.add(lan1Pad);

    const lan2Pad = new THREE.Mesh(
      new THREE.PlaneGeometry(8.6, 5.2),
      new THREE.MeshBasicMaterial({ color: 0x10b981, transparent: true, opacity: 0.12, side: THREE.DoubleSide })
    );
    lan2Pad.rotation.x = -Math.PI / 2;
    lan2Pad.position.set(6, 0, 0);
    scene.add(lan2Pad);

    scene.add(new THREE.AmbientLight(0xdbeafe, 0.95));
    const dirLight = new THREE.DirectionalLight(0xffffff, 1.25);
    dirLight.position.set(8, 16, 12);
    scene.add(dirLight);
    const ptLight1 = new THREE.PointLight(0x38bdf8, 1.8, 28);
    ptLight1.position.set(-6, 6, 5);
    scene.add(ptLight1);
    const ptLight2 = new THREE.PointLight(0x10b981, 1.6, 28);
    ptLight2.position.set(6, 6, 5);
    scene.add(ptLight2);

    const clickables = [];
    const deviceAnchors = {};
    const pinEls = {};

    function makeDevice(key, x, colorHex, kind, labelY) {
      const g = new THREE.Group();
      g.position.set(x, 0, 0);
      const bodyMat = new THREE.MeshLambertMaterial({ color: 0x1e293b });
      const trimMat = new THREE.MeshLambertMaterial({ color: 0x334155 });
      const glowMat = new THREE.MeshLambertMaterial({ color: colorHex, emissive: colorHex, emissiveIntensity: 0.75 });

      const base = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.2, 1.6), trimMat);
      base.position.y = 0.1;
      g.add(base);

      if (kind === "pc") {
        const stand = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.45, 0.2), trimMat);
        stand.position.set(0, 0.42, -0.1);
        const mon = new THREE.Mesh(new THREE.BoxGeometry(1.75, 1.15, 0.14), bodyMat);
        mon.position.set(0, 1.12, -0.1);
        const scr = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.92, 0.16), glowMat);
        scr.position.set(0, 1.12, -0.1);
        const kb = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.06, 0.4), trimMat);
        kb.position.set(0, 0.23, 0.45);
        g.add(stand, mon, scr, kb);
      } else if (kind === "switch") {
        const rack = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.52, 1.2), bodyMat);
        rack.position.y = 0.48;
        const led = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.12, 1.24), glowMat);
        led.position.y = 0.5;
        g.add(rack, led);
      } else if (kind === "router") {
        const cyl = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.05, 0.62, 28), bodyMat);
        cyl.position.y = 0.54;
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.86, 0.07, 12, 32), glowMat);
        ring.rotation.x = Math.PI / 2;
        ring.position.y = 0.88;
        const ant1 = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.05), glowMat);
        ant1.position.set(-0.48, 1.32, -0.2);
        const ant2 = ant1.clone();
        ant2.position.x = 0.48;
        g.add(cyl, ring, ant1, ant2);
      } else {
        const srv = new THREE.Mesh(new THREE.BoxGeometry(1.55, 2.1, 1.25), bodyMat);
        srv.position.y = 1.25;
        g.add(srv);
        for (const by of [0.72, 1.18, 1.64]) {
          const bay = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.16, 1.29), glowMat);
          bay.position.y = by;
          g.add(bay);
        }
      }

      g.userData.devKey = key;
      g.traverse((c) => { if (c.isMesh) { c.userData.devKey = key; clickables.push(c); } });
      scene.add(g);
      deviceAnchors[key] = new THREE.Vector3(x, labelY, 0);

      if (labelLayer) {
        const info = DEVICE_POS[key];
        const pin = document.createElement("div");
        pin.className = "sim-label-pin";
        pin.innerHTML = `<span class="pin-name">${info.label}</span><span class="pin-ip">${info.ip}</span>`;
        labelLayer.appendChild(pin);
        pinEls[key] = pin;
      }
      return g;
    }

    makeDevice("pc", -8, 0x3b82f6, "pc", 2.05);
    makeDevice("sw1", -4, 0xf59e0b, "switch", 1.35);
    makeDevice("r1", 0, 0x10b981, "router", 2.15);
    makeDevice("sw2", 4, 0xf59e0b, "switch", 1.35);
    makeDevice("srv", 8, 0x8b5cf6, "server", 2.55);

    const haloRing = new THREE.Mesh(
      new THREE.RingGeometry(1.25, 1.52, 36),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide, transparent: true, opacity: 0.85 })
    );
    haloRing.rotation.x = -Math.PI / 2;
    haloRing.position.set(-8, 0.03, 0);
    scene.add(haloRing);

    const cables = [];
    for (const [x1, x2] of [[-8, -4], [-4, 0], [0, 4], [4, 8]]) {
      const mat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.35 });
      const mesh = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, x2 - x1, 12), mat);
      mesh.rotation.z = Math.PI / 2;
      mesh.position.set((x1 + x2) / 2, 0.28, 0);
      scene.add(mesh);
      cables.push(mesh);
    }

    const pktGroup = new THREE.Group();
    const pktCore = new THREE.Mesh(
      new THREE.BoxGeometry(0.68, 0.46, 0.46),
      new THREE.MeshStandardMaterial({ color: 0x8b5cf6, emissive: 0x8b5cf6, emissiveIntensity: 1.0 })
    );
    const pktShell = new THREE.Mesh(
      new THREE.BoxGeometry(1.05, 0.72, 0.72),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.38, wireframe: true })
    );
    pktGroup.add(pktCore, pktShell);
    pktGroup.position.set(-8, 3.2, 0);
    scene.add(pktGroup);

    let pktPin = null;
    if (labelLayer) {
      pktPin = document.createElement("div");
      pktPin.className = "sim-pkt-pin";
      pktPin.textContent = "L7 · DATA";
      labelLayer.appendChild(pktPin);
    }

    let targetPos = new THREE.Vector3(-8, 3.2, 0);
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    const proj = new THREE.Vector3();

    const ro = new ResizeObserver(() => {
      const sz = getSize();
      w = sz.w;
      h = sz.h;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      if (w < 680 && camRadius < 27) camRadius = 28;
      else if (w >= 900 && camRadius > 26) camRadius = 22.5;
      needsRender = true;
    });
    ro.observe(mount);

    renderer.domElement.addEventListener("pointerdown", (e) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    });
    window.addEventListener("pointerup", () => { dragging = false; });
    window.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      camTheta -= (e.clientX - lastX) * 0.008;
      camPhi = Math.max(0.22, Math.min(1.35, camPhi - (e.clientY - lastY) * 0.006));
      lastX = e.clientX;
      lastY = e.clientY;
      needsRender = true;
    });
    renderer.domElement.addEventListener("click", (e) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(mouse, camera);
      const hits = raycaster.intersectObjects(clickables, false);
      if (hits.length > 0 && hits[0].object.userData.devKey) {
        onSelectDevice(hits[0].object.userData.devKey);
      }
    });

    const pinCache = new WeakMap();
    function placePin(el, worldVec, offsetY) {
      if (!el) return;
      proj.copy(worldVec).project(camera);
      if (proj.z > 1) {
        if (el.style.display !== "none") el.style.display = "none";
        return;
      }
      if (el.style.display === "none") el.style.display = "block";
      const px = Math.round((proj.x * 0.5 + 0.5) * w * 2) / 2;
      const py = Math.round((-proj.y * 0.5 + 0.5) * h * 2) / 2;
      const prev = pinCache.get(el);
      if (!prev || prev.x !== px || prev.y !== py) {
        el.style.transform = `translate3d(${px}px, ${py}px, 0) translate(-50%, ${offsetY})`;
        pinCache.set(el, { x: px, y: py });
      }
    }

    let rafId = null;
    let needsRender = true;
    let disposed = false;

    function requestDraw() {
      needsRender = true;
    }

    function animate() {
      if (disposed) return;
      rafId = requestAnimationFrame(animate);
      if (document.hidden) return;
      const dist = pktGroup.position.distanceTo(targetPos);
      if (dist > 0.02) {
        pktGroup.position.lerp(targetPos, 0.16);
        pktGroup.rotation.y += 0.04;
        needsRender = true;
      }
      if (!needsRender && !dragging) return;
      needsRender = false;
      camera.position.x = camLookX + camRadius * Math.sin(camTheta) * Math.cos(camPhi);
      camera.position.y = camRadius * Math.sin(camPhi);
      camera.position.z = camRadius * Math.cos(camTheta) * Math.cos(camPhi);
      camera.lookAt(camLookX, 1.15, 0);
      renderer.render(scene, camera);

      Object.entries(deviceAnchors).forEach(([k, vec]) => placePin(pinEls[k], vec, "-100%"));
      placePin(pktPin, pktGroup.position, "-140%");
    }
    animate();

    return {
      setTarget(st, cfg) {
        targetPos.set(st.x, st.y + 0.35, 0);
        const col = LAYER_HEX[st.layer] || 0x3b82f6;
        pktCore.material.color.setHex(col);
        pktCore.material.emissive.setHex(col);
        const scale = 0.85 + Math.min(4, (st.headers || []).length) * 0.12;
        pktShell.scale.setScalar(scale);
        const dPos = DEVICE_POS[st.node];
        if (dPos) {
          haloRing.position.set(dPos.x, 0.03, 0);
          haloRing.material.color.setHex(col);
        }
        Object.entries(pinEls).forEach(([k, el]) => el.classList.toggle("is-active", k === st.node));
        if (pktPin) {
          pktPin.textContent = formatPktTag(st, cfg);
          pktPin.style.background = LAYER_CSS[st.layer] || "#3b82f6";
        }
        cables.forEach((c, idx) => {
          const active = idx === st.cable;
          c.material.color.setHex(active ? 0xf87171 : 0x38bdf8);
          c.material.emissive.setHex(active ? 0xef4444 : 0x0284c7);
          c.material.emissiveIntensity = active ? 1.1 : 0.35;
        });
        requestDraw();
      },
      setCamera(mode) {
        if (mode === "front") { camTheta = 0; camPhi = 0.44; camRadius = w < 700 ? 28 : 22.5; camLookX = 0; }
        else if (mode === "router") { camTheta = 0.35; camPhi = 0.38; camRadius = 9.2; camLookX = 0; }
        else if (mode === "top") { camTheta = 0; camPhi = 1.28; camRadius = 25; camLookX = 0; }
        requestDraw();
      },
      dispose() {
        disposed = true;
        if (rafId) cancelAnimationFrame(rafId);
        ro.disconnect();
        renderer.dispose();
      }
    };
  }

  window.NetWizPacketSim = { initPacketSimulator };
})();
