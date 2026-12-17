window.NETWIZ_CHAPTERS = window.NETWIZ_CHAPTERS || [];

window.NETWIZ_CHAPTERS.push(
  {
    id: 5,
    code: "Chương 5",
    title: "Tầng Liên kết dữ liệu, Ethernet & Thiết kế Tô pô LAN",
    duration: "90 phút · 4 bài",
    grad: "linear-gradient(135deg, #0f172a 0%, #334155 50%, #4338ca 100%)",
    practiceHref: "student-topology-editor.html?lab=ch5",
    practiceLabel: "Vào Lab Chương 5: Vẽ sơ đồ Topology",
    analogy: "Hub giống chiếc loa phóng thanh trong phòng họp (ai nói cả phòng đều nghe, hai người nói cùng lúc sẽ nhiễu xung đột); Switch giống tổng đài thông minh nối riêng 2 người nói chuyện với nhau; Router là cánh cổng nối sang tòa nhà khác.",
    objectives: [
      "Hiểu các dịch vụ tầng Liên kết dữ liệu (framing, link access, error detection) và biết cách kiểm tra lỗi bằng Parity bit & CRC.",
      "Phân biệt các giao thức đa truy nhập: CSMA/CD (Ethernet có dây) vs CSMA/CA (Wi-Fi IEEE 802.11).",
      "Đọc hiểu cấu trúc khung Ethernet II, địa chỉ MAC 48-bit và cơ chế hoạt động của giao thức ARP.",
      "Trình bày cơ chế tự học (self-learning) của bảng MAC Table trên Switch, VLAN và so sánh Hub vs Switch vs Router.",
      "Áp dụng thiết kế hoàn chỉnh Case Study mạng văn phòng 8 máy + 1 Server (Prompt 3) và các dạng tô pô LAN."
    ],
    lessons: [
      {
        id: "5.1",
        title: "Phát hiện lỗi (Parity, CRC) & Đa truy nhập CSMA",
        duration: "25 phút",
        html: `
          <p>Tầng Liên kết dữ liệu (L2 — Data Link) nằm chủ yếu trong phần cứng <strong>card mạng (NIC)</strong>, chịu trách nhiệm truyền đơn vị <strong>Frame</strong> giữa hai nút kề nhau trên cùng một liên kết vật lý. Vì tín hiệu điện/sóng dễ bị nhiễu làm lật bit (<code>0 ↔ 1</code>), tầng L2 cung cấp cơ chế <strong>phát hiện lỗi (Error Detection)</strong> bằng cách gắn thêm các bit dư thừa <code>EDC</code>:</p>
          <ul>
            <li><strong>Bit chẵn lẻ (Parity Bit):</strong> Thêm 1 bit để tổng số bit <code>1</code> là chẵn (<em>even parity</em>) hoặc lẻ (<em>odd parity</em>). Parity 1 chiều chỉ phát hiện được số lẻ bit lỗi; Parity 2 chiều phát hiện và <em>sửa được</em> lỗi 1 bit.</li>
            <li><strong>CRC (Cyclic Redundancy Check):</strong> Kỹ thuật mạnh nhất, dùng trong Ethernet (<strong>CRC-32</strong> trong trường <code>FCS</code>) và Wi-Fi. Hai bên thống nhất đa thức sinh <code>G</code> dài <code>r + 1</code> bit. Máy gửi thêm <code>r</code> bit <code>0</code> vào sau dữ liệu <code>D</code>, chia nhị phân modulo-2 (phép <code>XOR</code>, không nhớ) cho <code>G</code> để lấy phần dư <code>R</code> rồi gắn vào cuối khung. Tại máy nhận, chia lại toàn bộ khung cho <code>G</code>: nếu <strong>dư 0</strong> là khung hợp lệ, khác 0 là có lỗi!</li>
          </ul>
          <h4>5.1.1. Giao thức Đa truy nhập (Multiple Access): CSMA/CD vs CSMA/CA</h4>
          <p>Khi nhiều máy cùng dùng chung một môi trường truyền quảng bá (như cáp Ethernet cũ dùng Hub hoặc sóng Wi-Fi), hai máy phát cùng lúc sẽ gây <strong>xung đột (Collision)</strong>.</p>
          <div class="table-wrap mb-3"><table class="data-table">
            <thead><tr><th>Tiêu chí</th><th>CSMA/CD (Ethernet có dây)</th><th>CSMA/CA (Wi-Fi IEEE 802.11)</th></tr></thead>
            <tbody>
              <tr><td class="fw-bold">Ý nghĩa viết tắt</td><td>Collision <strong>Detection</strong> (Phát hiện xung đột).</td><td>Collision <strong>Avoidance</strong> (Tránh xung đột).</td></tr>
              <tr><td class="fw-bold">Nguyên lý</td><td>Nghe đường truyền rảnh rồi phát. Nếu vừa phát vừa nghe thấy va chạm → <strong>dừng ngay</strong>, gửi tín hiệu Jam, chờ ngẫu nhiên theo <em>Binary Exponential Backoff</em> rồi phát lại.</td><td>Do sóng vô tuyến không thể vừa phát vừa nghe (và có bài toán <em>trạm ẩn — hidden terminal</em>), Wi-Fi tránh va chạm trước bằng thời gian chờ <code>DIFS</code>, <code>SIFS</code>, tùy chọn <code>RTS/CTS</code> và yêu cầu <code>ACK</code> ở tầng L2.</td></tr>
            </tbody>
          </table></div>
        `
      },
      {
        id: "5.2",
        title: "Khung Ethernet II, Địa chỉ MAC & Giao thức ARP",
        duration: "20 phút",
        html: `
          <p><strong>Ethernet</strong> là công nghệ mạng LAN có dây thống trị thế giới. Mỗi card mạng NIC được nhà sản xuất ghi cứng một <strong>địa chỉ MAC (Media Access Control)</strong> dài <strong>48 bit</strong> (6 bytes = 12 ký tự thập lục phân, ví dụ <code>AA:11:22:33:44:01</code>). 3 bytes đầu (OUI) định danh hãng sản xuất (Cisco, Intel, Realtek...), 3 bytes sau là số sê-ri duy nhất. Địa chỉ MAC quảng bá (Broadcast) là <strong><code>FF:FF:FF:FF:FF:FF</code></strong>.</p>
          <div class="lesson-diagram"><svg viewBox="0 0 720 96" style="width:100%;height:auto;display:block;">
            <text x="360" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Cấu trúc Khung Ethernet II (Tầng 2 — Data Link)</text>
            <rect x="14" y="30" width="90" height="46" rx="5" fill="#f1f5f9" stroke="#64748b"/><text x="59" y="51" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">Preamble</text><text x="59" y="66" text-anchor="middle" font-size="9" fill="#64748b">8 bytes</text>
            <rect x="108" y="30" width="110" height="46" rx="5" fill="#fffbeb" stroke="#b45309"/><text x="163" y="51" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">Dst MAC</text><text x="163" y="66" text-anchor="middle" font-size="9" fill="#64748b">6 bytes</text>
            <rect x="222" y="30" width="110" height="46" rx="5" fill="#fffbeb" stroke="#b45309"/><text x="277" y="51" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">Src MAC</text><text x="277" y="66" text-anchor="middle" font-size="9" fill="#64748b">6 bytes</text>
            <rect x="336" y="30" width="76" height="46" rx="5" fill="#eff6ff" stroke="#1d4ed8"/><text x="374" y="51" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">Type</text><text x="374" y="66" text-anchor="middle" font-size="9" fill="#64748b">2 bytes</text>
            <rect x="416" y="30" width="210" height="46" rx="5" fill="#ecfdf5" stroke="#047857"/><text x="521" y="51" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">Payload (IP Packet)</text><text x="521" y="66" text-anchor="middle" font-size="9" fill="#64748b">46 – 1500 bytes (MTU)</text>
            <rect x="630" y="30" width="76" height="46" rx="5" fill="#fef2f2" stroke="#b91c1c"/><text x="668" y="51" text-anchor="middle" font-size="10" font-weight="700" fill="#b91c1c">FCS</text><text x="668" y="66" text-anchor="middle" font-size="9" fill="#64748b">4 bytes</text>
          </svg></div>
          <ul>
            <li><strong>Preamble (7B + 1B SFD):</strong> Đồng bộ xung nhịp giữa card mạng gửi và nhận.</li>
            <li><strong>EtherType (2B):</strong> Cho biết tầng trên là giao thức nào (<code>0x0800 = IPv4</code>, <code>0x0806 = ARP</code>, <code>0x86DD = IPv6</code>).</li>
            <li><strong>Payload (46 – 1.500 bytes):</strong> Nếu dữ liệu ngắn hơn 46 bytes sẽ được độn thêm (padding) để đảm bảo kích thước khung tối thiểu là <strong>64 bytes</strong> (6+6+2+46+4) và tối đa <strong>1.518 bytes</strong> (không tính Preamble).</li>
            <li><strong>FCS (4B):</strong> Mã kiểm lỗi CRC-32; nếu lỗi, Switch/NIC âm thầm hủy khung.</li>
          </ul>
          <h4>5.2.1. Giao thức ARP (Address Resolution Protocol)</h4>
          <p><strong>ARP</strong> làm cầu nối giữa IP (L3) và MAC (L2): <em>"Đã biết IP đích trong cùng LAN, hỏi MAC đích là gì?"</em></p>
          <ol>
            <li>PC-01 kiểm tra bảng <strong>ARP Cache</strong> cục bộ (xem bằng lệnh <code>arp -a</code>). Nếu chưa có:</li>
            <li>PC-01 phát gói <strong>ARP Request</strong> dạng <strong>Broadcast</strong> (<code>Dst MAC = FF:FF:FF:FF:FF:FF</code>) tới mọi máy trong LAN: <em>"Ai có IP 192.168.1.1 cho tôi xin MAC!"</em>.</li>
            <li>Chỉ duy nhất máy có IP đó (Router R1) phản hồi <strong>ARP Reply</strong> dạng <strong>Unicast</strong> chứa MAC của mình. PC-01 lưu vào ARP Cache trong một khoảng thời gian TTL (thường 2–20 phút).</li>
          </ol>
          <div class="callout-exam">
            <strong>Phân biệt DNS vs ARP (câu hỏi bẫy kinh điển):</strong>
            <strong>DNS</strong> dịch <em>Tên miền → IP</em> (chạy khắp Internet). <strong>ARP</strong> dịch <em>IP → MAC</em> (<strong>CHỈ</strong> hoạt động trong phạm vi cùng 1 mạng LAN, không vượt qua Router!).
          </div>
        `
      },
      {
        id: "5.3",
        title: "Switch tự học, VLAN & So sánh Hub / Switch / Router",
        duration: "20 phút",
        html: `
          <p><strong>Switch (L2)</strong> là thiết bị cắm-là-chạy (<em>plug-and-play</em>) nhờ khả năng <strong>tự học (Self-Learning)</strong> mà không cần quản trị viên gõ tay bảng địa chỉ MAC:</p>
          <ol>
            <li><strong>Học (Learn):</strong> Khi nhận được một khung đi vào từ cổng <code>Fa0/1</code>, Switch ghi lại <strong>địa chỉ MAC NGUỒN (Src MAC)</strong> kèm cổng <code>Fa0/1</code> và thời gian TTL vào <strong>MAC Table</strong>.</li>
            <li><strong>Chuyển tiếp (Forward / Filter):</strong> Switch tra <strong>địa chỉ MAC ĐÍCH (Dst MAC)</strong> trong MAC Table:
              <ul>
                <li>Nếu tìm thấy và cùng cổng vào → <strong>Lọc bỏ (Drop/Filter)</strong>.</li>
                <li>Nếu tìm thấy ở cổng khác (vd <code>Fa0/24</code>) → <strong>Đẩy riêng (Forward)</strong> ra đúng cổng <code>Fa0/24</code>.</li>
                <li>Nếu <em>chưa có</em> trong bảng (hoặc là Broadcast <code>FF:FF:FF:FF:FF:FF</code>) → <strong>Quảng bá ngập lụt (Flood)</strong> ra tất cả các cổng <em>trừ cổng vừa nhận</em>.</li>
              </ul>
            </li>
          </ol>
          <h4>5.3.1. So sánh Hub (L1), Switch (L2) và Router (L3)</h4>
          <div class="table-wrap mb-3"><table class="data-table">
            <thead><tr><th>Thiết bị</th><th>Tầng OSI</th><th>Miền xung đột (Collision)</th><th>Miền quảng bá (Broadcast)</th><th>Vai trò chính</th></tr></thead>
            <tbody>
              <tr><td class="fw-bold">Hub / Repeater</td><td>L1 (Physical)</td><td><strong>1 miền chung</strong> (tất cả cổng)</td><td><strong>1 miền chung</strong></td><td>Khuếch đại bit, đã lỗi thời</td></tr>
              <tr><td class="fw-bold">Switch</td><td>L2 (Data Link)</td><td><strong>Tách theo từng cổng</strong></td><td>1 miền chung (trừ khi chia VLAN)</td><td>Kết nối PC/Server tốc độ cao trong LAN</td></tr>
              <tr><td class="fw-bold">Router</td><td>L3 (Network)</td><td><strong>Tách theo từng cổng</strong></td><td><strong>Tách theo từng cổng</strong></td><td>Định tuyến giữa các LAN &amp; ra Internet</td></tr>
            </tbody>
          </table></div>
          <p><strong>VLAN (Virtual LAN — IEEE 802.1Q):</strong> Cho phép chia 1 Switch vật lý thành nhiều mạng LAN logic tách biệt (vd: VLAN 10 Kế toán, VLAN 20 Kỹ thuật) để cô lập miền quảng bá và tăng bảo mật mà không cần mua thêm Switch. Cáp nối giữa 2 Switch mang nhiều VLAN gọi là cổng <strong>Trunk</strong> (gắn thẻ 4-byte VLAN ID).</p>
        `
      },
      {
        id: "5.4",
        title: "Case Study: Thiết kế mạng văn phòng 8 PC + 1 Server",
        duration: "25 phút",
        html: `
          <p>Tô pô mạng (<em>Topology</em>) mô tả cách bố trí và kết nối vật lý/logic giữa các thiết bị. Các dạng tô pô phổ biến gồm: <strong>Star (Hình sao)</strong> — phổ biến nhất nhờ dùng Switch trung tâm, 1 dây hỏng không ảnh hưởng máy khác; <strong>Bus</strong> (1 dây trục chung, đã lỗi thời); <strong>Ring</strong> (vòng tròn); và <strong>Mesh</strong> (lưới, dự phòng cao cho lõi mạng/Router).</p>
          <div class="callout-example">
            <strong>Case Study chuẩn (tham chiếu Prompt 3 đề bài BTL-23):</strong>
            <em>"Hãy thiết kế sơ đồ tô pô cho một văn phòng nhỏ gồm <strong>8 máy tính nhân viên (PC)</strong> và <strong>1 máy chủ nội bộ (Server)</strong>, có kết nối Internet."</em>
            <ol>
              <li><strong>Bước 1 — Chọn tô pô &amp; thiết bị gom dây:</strong> Dùng mô hình <strong>hình sao (Star)</strong> với <strong>1 Switch 16 hoặc 24 cổng</strong> (tốc độ Gigabit 1000Mbps). <em>Lý do:</em> Tổng số cổng cần tối thiểu là <code>8 PC + 1 Server + 1 Router = 10 cổng</code> (cần dư cổng dự phòng mở rộng, nên Switch 8 cổng sẽ thiếu). Tuyệt đối <strong>không dùng Hub</strong> vì Hub gộp chung miền xung đột làm nghẽn mạng.</li>
              <li><strong>Bước 2 — Thêm Router biên (Default Gateway):</strong> Nối 1 cổng uplink (vd <code>Fa0/24</code>) của Switch lên cổng <code>Gi0/0</code> của <strong>Router R1</strong> để làm cửa ngõ ra Internet (chạy NAT) và cấp DHCP. (Nếu văn phòng muốn tách riêng phòng Kế toán và Kỹ thuật, ta có thể cấu hình 2 VLAN trên Switch hoặc nối 2 Switch vào 2 cổng riêng của Router).</li>
              <li><strong>Bước 3 — Chọn loại cáp nối:</strong> Dùng cáp xoắn đôi <strong>Cat5e / Cat6</strong> (chuẩn RJ45, bấm thẳng — <em>straight-through</em> — cho thiết bị khác loại như PC–Switch, Switch–Router). Chiều dài mỗi đoạn cáp đồng tối đa <code>100 mét</code>.</li>
              <li><strong>Bước 4 — Quy hoạch bảng địa chỉ IP nhất quán:</strong> Chọn dải Private IP lớp C <code>192.168.10.0/24</code> (hoặc <code>/28</code> có 14 host hợp lệ nếu muốn tiết kiệm IP tối đa):
                <ul>
                  <li>Router R1 (Gateway): <code>192.168.10.1</code> (IP tĩnh)</li>
                  <li>Server nội bộ: <code>192.168.10.10</code> (IP tĩnh để nhân viên luôn truy cập cố định)</li>
                  <li>8 PC nhân viên: <code>192.168.10.21 – 192.168.10.28</code> (tĩnh hoặc cấp DHCP)</li>
                  <li>Subnet Mask chung: <code>255.255.255.0</code> (hoặc <code>255.255.255.240</code> với <code>/28</code>)</li>
                </ul>
              </li>
            </ol>
          </div>
          <p><strong>Bài tập thực hành nhỏ:</strong> Chuyển sang tab <em>Phiếu Lab thực hành</em> và mở <strong>Topology Editor</strong> để tự tay kéo thả lại mô hình trên, cấu hình IP và bấm <em>Kiểm tra lỗi</em>!</p>
        `
      }
    ],
    lab: {
      title: "Lab 5: Tự thiết kế sơ đồ mạng văn phòng 8 PC + 1 Server",
      goal: "Sử dụng Topology Editor SVG để dựng hoàn chỉnh sơ đồ mạng văn phòng, cấu hình IP không trùng lặp, kiểm tra lỗi tự động (0 lỗi) và lưu lại sơ đồ.",
      steps: [
        "Bấm 'Vào Lab Chương 5' để mở Topology Editor SVG.",
        "Thử bấm AI-2 (AI Topology Advisor) với gợi ý '8 máy + 1 server' hoặc tự kéo thả: 1 Router, 1 Switch, 1 Server và tối thiểu 4–8 PC.",
        "Bật chế độ nối dây để nối toàn bộ PC, Server và Router vào Switch (mô hình Star).",
        "Cấu hình IP nhất quán: Router 192.168.10.1, Server 192.168.10.10, các PC từ 192.168.10.21 trở đi.",
        "Bấm 'Kiểm tra lỗi' để xác nhận 0 lỗi (không thiếu IP, không trùng IP, không cô lập, không dùng Hub), rồi bấm 'Lưu sơ đồ'."
      ]
    },
    summary: "Ghi nhớ Chương 5: MAC dài 48-bit (broadcast FF:FF:FF:FF:FF:FF). Ethernet II tối thiểu 64B, tối đa 1.518B, kiểm lỗi CRC-32 (FCS). ARP tìm MAC từ IP (chỉ trong LAN). Switch tự học theo Src MAC, tách miền xung đột; Router tách cả miền xung đột lẫn miền quảng bá.",
    quiz: [
      { q: "Giao thức ARP dùng để làm gì?", opts: ["Cấp phát IP tự động", "Dịch tên miền sang IP", "Tìm địa chỉ MAC khi đã biết IP trong cùng LAN", "Mã hóa dữ liệu HTTP"], ans: 2, exp: "ARP (Address Resolution Protocol) tìm MAC tương ứng của một IP trong phạm vi mạng LAN cục bộ." },
      { q: "Địa chỉ MAC quảng bá (Broadcast) ở tầng 2 là gì?", opts: ["00:00:00:00:00:00", "255.255.255.255", "FF:FF:FF:FF:FF:FF", "127.0.0.1"], ans: 2, exp: "Địa chỉ MAC dài 48-bit; dạng toàn bit 1 (broadcast) là FF:FF:FF:FF:FF:FF." },
      { q: "Switch cập nhật bảng MAC Table của mình dựa trên địa chỉ nào của khung Ethernet đến?", opts: ["Địa chỉ MAC đích (Dst MAC)", "Địa chỉ MAC nguồn (Src MAC)", "Địa chỉ IP nguồn (Src IP)", "Số cổng TCP"], ans: 1, exp: "Switch học vị trí thiết bị bằng cách ghi nhớ MAC nguồn (Src MAC) gắn với cổng vật lý mà khung vừa đi vào." },
      { q: "Nếu Switch nhận được một khung có Dst MAC CHƯA có trong bảng MAC Table, nó sẽ làm gì?", opts: ["Hủy bỏ khung ngay", "Gửi ngược lại cổng vừa nhận", "Đẩy ngập lụt (Flood) ra mọi cổng trừ cổng vừa nhận", "Hỏi DNS Server"], ans: 2, exp: "Cơ chế unknown unicast flooding giúp tìm thiết bị đích mà không làm rớt gói tin." },
      { q: "Một Switch 24 cổng nối với 1 Router (chưa chia VLAN) tạo ra bao nhiêu miền xung đột và bao nhiêu miền quảng bá?", opts: ["1 miền xung đột, 1 miền quảng bá", "24 miền xung đột, 1 miền quảng bá", "24 miền xung đột, 24 miền quảng bá", "1 miền xung đột, 24 miền quảng bá"], ans: 1, exp: "Switch tách miền xung đột theo từng cổng (24 miền), nhưng toàn bộ cổng vẫn nằm chung 1 miền quảng bá." },
      { q: "Mạng không dây Wi-Fi (IEEE 802.11) sử dụng giao thức đa truy nhập nào?", opts: ["CSMA/CD", "CSMA/CA", "Token Ring", "PPP"], ans: 1, exp: "Wi-Fi dùng CSMA/CA (Collision Avoidance — tránh xung đột) vì không thể vừa phát vừa nghe để phát hiện va chạm." },
      { q: "Trường FCS (4 bytes) ở cuối khung Ethernet II dùng để làm gì?", opts: ["Lưu địa chỉ IP", "Kiểm tra lỗi toàn vẹn khung dữ liệu bằng CRC-32", "Xác định số cổng TCP", "Định tuyến gói tin"], ans: 1, exp: "FCS (Frame Check Sequence) dùng mã CRC-32 để phát hiện khung bị lỗi bit trong quá trình truyền." },
      { q: "Cho văn phòng 8 PC + 1 Server + 1 Router, nên chọn thiết bị gom dây nào?", opts: ["Hub 8 cổng", "Switch 8 cổng", "Switch 16 hoặc 24 cổng", "Repeater"], ans: 2, exp: "Tổng cần tối thiểu 10 cổng (8 PC + 1 Server + 1 Router) + dự phòng, nên chọn Switch 16 hoặc 24 cổng." }
    ]
  }
);
