(function () {
  const DONE_KEY = "netwiz_completed_chapters_v1";

  const CHAPTERS = [
    {
      id: 1,
      code: "Chương 1",
      title: "Tổng quan & Mô hình OSI / TCP-IP",
      duration: "35 phút",
      practiceHref: "student-packet-sim.html",
      practiceLabel: "Thực hành: Mô phỏng Gói tin",
      analogy: "Gửi dữ liệu qua mạng giống như gửi thư bưu điện lồng nhiều phong bì: tầng ứng dụng viết nội dung lá thư (Data), các tầng bên dưới lần lượt bọc thêm phong bì ghi Cổng dịch vụ (phòng ban), Địa chỉ IP (địa chỉ nhà người nhận) và Địa chỉ MAC (trạm bưu cục kế tiếp).",
      objectives: [
        "Giải thích được vì sao mạng máy tính sử dụng kiến trúc phân tầng độc lập.",
        "So sánh chính xác mô hình 7 tầng OSI và mô hình 5 tầng TCP/IP cùng tên đơn vị dữ liệu (PDU).",
        "Mô tả được quá trình Đóng gói (Encapsulation) ở máy gửi và Mở gói (Decapsulation) ở máy nhận.",
        "Phân biệt địa chỉ IP (End-to-End) và địa chỉ MAC (Hop-by-Hop) khi gói tin đi qua Router."
      ],
      diagram: `<svg viewBox="0 0 720 220" style="width:100%;height:auto;display:block;">
        <text x="150" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Mô hình OSI (7 tầng)</text>
        <text x="530" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Mô hình TCP/IP (5 tầng) & PDU</text>
        <rect x="40" y="34" width="220" height="24" rx="5" fill="#f5f3ff" stroke="#6d28d9"/><text x="150" y="50" text-anchor="middle" font-size="11" fill="#6d28d9">7. Application (Ứng dụng)</text>
        <rect x="40" y="61" width="220" height="24" rx="5" fill="#f5f3ff" stroke="#6d28d9"/><text x="150" y="77" text-anchor="middle" font-size="11" fill="#6d28d9">6. Presentation (Trình diễn)</text>
        <rect x="40" y="88" width="220" height="24" rx="5" fill="#f5f3ff" stroke="#6d28d9"/><text x="150" y="104" text-anchor="middle" font-size="11" fill="#6d28d9">5. Session (Phiên)</text>
        <rect x="40" y="115" width="220" height="24" rx="5" fill="#eff6ff" stroke="#1d4ed8"/><text x="150" y="131" text-anchor="middle" font-size="11" fill="#1d4ed8">4. Transport (Giao vận)</text>
        <rect x="40" y="142" width="220" height="24" rx="5" fill="#ecfdf5" stroke="#047857"/><text x="150" y="158" text-anchor="middle" font-size="11" fill="#047857">3. Network (Mạng)</text>
        <rect x="40" y="169" width="220" height="24" rx="5" fill="#fffbeb" stroke="#b45309"/><text x="150" y="185" text-anchor="middle" font-size="11" fill="#b45309">2. Data Link (Liên kết dữ liệu)</text>
        <rect x="40" y="196" width="220" height="22" rx="5" fill="#fef2f2" stroke="#b91c1c"/><text x="150" y="211" text-anchor="middle" font-size="11" fill="#b91c1c">1. Physical (Vật lý)</text>
        <rect x="380" y="34" width="300" height="78" rx="6" fill="#f5f3ff" stroke="#6d28d9" stroke-width="1.5"/><text x="530" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#6d28d9">Application (HTTP, DNS, FTP)</text><text x="530" y="88" text-anchor="middle" font-size="11" fill="#475569">PDU: Data (Dữ liệu)</text>
        <rect x="380" y="115" width="300" height="24" rx="5" fill="#eff6ff" stroke="#1d4ed8"/><text x="530" y="131" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">Transport (TCP/UDP) — Segment</text>
        <rect x="380" y="142" width="300" height="24" rx="5" fill="#ecfdf5" stroke="#047857"/><text x="530" y="158" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">Network (IPv4/ICMP) — Packet</text>
        <rect x="380" y="169" width="300" height="24" rx="5" fill="#fffbeb" stroke="#b45309"/><text x="530" y="185" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">Data Link (Ethernet/MAC) — Frame</text>
        <rect x="380" y="196" width="300" height="22" rx="5" fill="#fef2f2" stroke="#b91c1c"/><text x="530" y="211" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">Physical (Cáp/Sóng) — Bits (0/1)</text>
        <path d="M268 73 L372 73 M268 127 L372 127 M268 154 L372 154 M268 181 L372 181 M268 207 L372 207" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>
      </svg>`,
      sections: [
        {
          id: "c1-s1",
          heading: "1.1. Tại sao cần kiến trúc phân tầng?",
          body: "<p>Truyền một trang web từ Việt Nam sang Mỹ liên quan đến hàng chục vấn đề phức tạp: tín hiệu điện trên cáp đồng, sửa lỗi bit, định tuyến qua hàng chục Router, đảm bảo không mất gói và hiển thị HTML. Kiến trúc phân tầng chia nhỏ bài toán lớn thành các lớp độc lập (tính mô-đun): thay đổi cáp đồng sang cáp quang ở Tầng 1 không làm ảnh hưởng đến trình duyệt web ở Tầng 7.</p>"
        },
        {
          id: "c1-s2",
          heading: "1.2. Quá trình Đóng gói (Encapsulation) & Mở gói (Decapsulation)",
          body: "<p>Tại máy gửi (PC-01), dữ liệu đi từ trên xuống dưới (L7 → L1). Mỗi tầng gắn thêm một phần tiêu đề (<strong>Header</strong>) — riêng tầng Data Link gắn thêm mã kiểm lỗi <strong>FCS (Trailer)</strong> ở cuối khung:</p><ul><li><strong>Application:</strong> Sinh dữ liệu gốc (<code>Data</code>), ví dụ <code>GET /index.html HTTP/1.1</code>.</li><li><strong>Transport:</strong> Gắn Header TCP/UDP (cổng nguồn/đích) → tạo thành <code>Segment</code> (TCP) hoặc <code>Datagram</code> (UDP).</li><li><strong>Network:</strong> Gắn Header IPv4 (IP nguồn/đích, TTL) → tạo thành <code>Packet</code>.</li><li><strong>Data Link:</strong> Gắn Header Ethernet (MAC nguồn/đích) + FCS → tạo thành <code>Frame</code>.</li><li><strong>Physical:</strong> Chuyển khung thành chuỗi bit <code>0/1</code> phát lên dây cáp.</li></ul><p>Tại máy nhận (WEB-SRV), quá trình diễn ra ngược lại từ L1 lên L7: mỗi tầng kiểm tra và bóc bỏ Header tương ứng để trả lại dữ liệu gốc cho ứng dụng.</p>"
        },
        {
          id: "c1-s3",
          heading: "1.3. Quy tắc IP (End-to-End) và MAC (Hop-by-Hop)",
          body: "<p>Đây là câu hỏi xuất hiện nhiều nhất trong các đề thi Mạng máy tính. Khi gói tin đi từ PC-01 (<code>192.168.1.10</code>) qua Router R1 tới WEB-SRV (<code>10.0.0.100</code>):</p><ul><li><strong>Địa chỉ IP nguồn và đích GIỮ NGUYÊN</strong> trên suốt hành trình (trừ khi có NAT).</li><li><strong>Địa chỉ MAC nguồn và đích THAY ĐỔI MỚI</strong> tại mỗi chặng đi qua Router, vì MAC chỉ có ý nghĩa trong phạm vi mạng LAN cục bộ.</li><li><strong>Switch (L2)</strong> chỉ đọc MAC đích để chuyển khung, không đụng tới IP; <strong>Router (L3)</strong> mở tới tầng IP, giảm <code>TTL</code> đi 1 (vd: 64 → 63) để chống lặp vô hạn, tra bảng định tuyến rồi đóng khung Ethernet mới.</li></ul>"
        }
      ],
      table: {
        headers: ["Tầng TCP/IP", "Đơn vị PDU", "Địa chỉ / Định danh", "Thiết bị tiêu biểu"],
        rows: [
          ["Application (L7)", "Data", "Tên miền / URL", "PC, Server (trình duyệt, app)"],
          ["Transport (L4)", "Segment / Datagram", "Số hiệu cổng (Port 0–65535)", "Hệ điều hành (TCP/UDP stack)"],
          ["Network (L3)", "Packet", "Địa chỉ IPv4 / IPv6 (32/128-bit)", "Router, Layer-3 Switch"],
          ["Data Link (L2)", "Frame", "Địa chỉ MAC (48-bit hex)", "Switch, NIC, Bridge"],
          ["Physical (L1)", "Bits (0/1)", "Xung điện / Ánh sáng / Sóng", "Hub, Repeater, Cáp Cat6"]
        ]
      },
      summary: "Ghi nhớ: Data → Segment → Packet → Frame → Bits. Qua Router: IP giữ nguyên, MAC đổi mới, TTL giảm 1.",
      quiz: [
        { q: "Đơn vị dữ liệu (PDU) tại tầng Network (L3) là gì?", opts: ["Frame", "Segment", "Packet", "Bits"], ans: 2, exp: "Tầng Network (L3) đóng gói IP Header tạo thành Packet; Frame thuộc L2 và Segment thuộc L4." },
        { q: "Khi gói tin đi qua Router R1 sang mạng LAN khác, thông tin nào THAY ĐỔI?", opts: ["Địa chỉ IP đích", "Địa chỉ MAC nguồn/đích và TTL", "Số cổng đích (Dst Port)", "Nội dung HTTP Payload"], ans: 1, exp: "Router gỡ khung Ethernet cũ, giảm TTL đi 1 và đóng khung Ethernet mới với MAC của chặng tiếp theo; IP giữ nguyên." },
        { q: "Thiết bị Switch hoạt động mặc định ở tầng nào?", opts: ["Tầng 1 (Physical)", "Tầng 2 (Data Link)", "Tầng 3 (Network)", "Tầng 4 (Transport)"], ans: 1, exp: "Switch đọc địa chỉ MAC đích ở Tầng 2 và tra bảng MAC Table để chuyển khung ra đúng cổng." }
      ]
    },
    {
      id: 2,
      code: "Chương 2",
      title: "Tầng Ứng dụng & Giao thức Cổng (Port)",
      duration: "30 phút",
      practiceHref: "student-protocol-flashcards.html",
      practiceLabel: "Thực hành: Thẻ Giao thức & Đố nhanh",
      analogy: "Nếu địa chỉ IP giống như số nhà của một tòa chung cư lớn, thì số hiệu cổng (Port) chính là số phòng cụ thể để người giao hàng biết phải gõ cửa Web Server (phòng 80/443) hay DNS Server (phòng 53).",
      objectives: [
        "Hiểu mô hình Client–Server và cơ chế phân kênh (demultiplexing) nhờ cặp IP:Port (Socket).",
        "Phân loại 3 dải số cổng: Well-Known (0–1023), Registered (1024–49151) và Ephemeral (49152–65535).",
        "Thuộc lòng các giao thức và số cổng chuẩn: HTTP, HTTPS, DNS, FTP, SSH, SMTP, DHCP, SNMP.",
        "Trình bày được trình tự khi người dùng gõ một tên miền vào trình duyệt (DNS trước, HTTP/HTTPS sau)."
      ],
      diagram: `<svg viewBox="0 0 720 155" style="width:100%;height:auto;display:block;">
        <rect x="24" y="42" width="130" height="72" rx="10" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.5"/>
        <text x="89" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">Trình duyệt (PC)</text>
        <text x="89" y="90" text-anchor="middle" font-size="10" font-family="monospace" fill="#475569">192.168.1.10</text>
        <rect x="295" y="18" width="140" height="54" rx="10" fill="#fffbeb" stroke="#b45309" stroke-width="1.5"/>
        <text x="365" y="42" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">DNS Server</text>
        <text x="365" y="58" text-anchor="middle" font-size="10" font-family="monospace" fill="#475569">UDP Port 53</text>
        <rect x="550" y="72" width="145" height="62" rx="10" fill="#f5f3ff" stroke="#6d28d9" stroke-width="1.5"/>
        <text x="622" y="98" text-anchor="middle" font-size="12" font-weight="700" fill="#6d28d9">Web Server</text>
        <text x="622" y="116" text-anchor="middle" font-size="10" font-family="monospace" fill="#475569">10.0.0.100:443</text>
        <path d="M154 62 L292 40" stroke="#b45309" stroke-width="2" fill="none"/>
        <text x="220" y="38" text-anchor="middle" font-size="10" fill="#b45309">1. Hỏi IP netwiz.edu.vn</text>
        <path d="M292 56 L154 78" stroke="#047857" stroke-width="2" stroke-dasharray="4 3" fill="none"/>
        <text x="228" y="84" text-anchor="middle" font-size="10" fill="#047857">2. Trả về 10.0.0.100</text>
        <path d="M154 96 L546 102" stroke="#6d28d9" stroke-width="2.2" fill="none"/>
        <text x="350" y="122" text-anchor="middle" font-size="10" font-weight="700" fill="#6d28d9">3. TCP Handshake + GET /index.html (HTTPS :443)</text>
      </svg>`,
      sections: [
        {
          id: "c2-s1",
          heading: "2.1. Khái niệm Socket và 3 dải số hiệu cổng",
          body: "<p>Một máy chủ có thể chạy đồng thời Web, Email và FTP trên cùng 1 địa chỉ IP. Để không nhầm lẫn, hệ điều hành định danh mỗi tiến trình bằng <strong>Socket = IP : Port</strong> (16-bit, từ 0 đến 65535):</p><ul><li><strong>Well-Known Ports (0 – 1023):</strong> Dành cho các dịch vụ chuẩn quốc tế (HTTP 80, HTTPS 443, SSH 22, DNS 53).</li><li><strong>Registered Ports (1024 – 49151):</strong> Dành cho ứng dụng đăng ký (MySQL 3306, PostgreSQL 5432, HTTP thay thế 8080).</li><li><strong>Dynamic / Ephemeral Ports (49152 – 65535):</strong> Cổng nguồn ngẫu nhiên mà máy khách tự cấp tạm cho mỗi kết nối.</li></ul>"
        },
        {
          id: "c2-s2",
          heading: "2.2. Điều gì xảy ra khi bạn gõ https://netwiz.edu.vn?",
          body: "<p>Trình duyệt không hiểu tên miền bằng chữ mà chỉ gửi gói tin được tới địa chỉ IP. Do đó nó thực hiện 2 bước tuần tự: (1) Gửi bản tin <strong>DNS Query</strong> tới cổng <strong>53/UDP</strong> để hỏi bản ghi <code>A</code> của <code>netwiz.edu.vn</code> và nhận về <code>10.0.0.100</code>; (2) Mở kết nối <strong>TCP</strong> tới <code>10.0.0.100:443</code>, thương lượng mã hóa TLS rồi gửi yêu cầu <code>HTTP GET</code>.</p>"
        }
      ],
      table: {
        headers: ["Giao thức", "Số cổng", "Giao vận", "Mô tả ngắn"],
        rows: [
          ["HTTP", "80", "TCP", "Truyền tải siêu văn bản (không mã hóa)"],
          ["HTTPS", "443", "TCP", "HTTP bảo mật qua TLS/SSL (mã hóa)"],
          ["DNS", "53", "UDP / TCP", "Phân giải tên miền ↔ địa chỉ IP"],
          ["FTP", "21 (Ctrl) / 20 (Data)", "TCP", "Truyền tập tin giữa Client và Server"],
          ["SSH", "22", "TCP", "Điều khiển thiết bị từ xa có mã hóa"],
          ["SMTP", "25 / 587", "TCP", "Gửi thư điện tử"],
          ["DHCP", "67 / 68", "UDP", "Cấp phát tự động IP, Mask, Gateway, DNS (DORA)"],
          ["SNMP", "161 / 162", "UDP", "Giám sát thiết bị mạng (Switch, Router)"]
        ]
      },
      summary: "Ghi nhớ: Web dùng 80/443 (TCP), DNS dùng 53 (UDP), SSH dùng 22 (TCP), DHCP dùng 67/68 (UDP) theo chu trình DORA (Discover–Offer–Request–ACK).",
      quiz: [
        { q: "Trước khi tải trang https://netwiz.edu.vn, máy tính dùng giao thức nào để tìm IP của tên miền?", opts: ["DHCP (67/UDP)", "DNS (53/UDP)", "FTP (21/TCP)", "SMTP (25/TCP)"], ans: 1, exp: "DNS (Domain Name System) chạy ở cổng 53/UDP chịu trách nhiệm dịch tên miền sang địa chỉ IP." },
        { q: "Cổng nguồn 51422 của trình duyệt thuộc nhóm cổng nào?", opts: ["Well-Known (0–1023)", "Registered (1024–49151)", "Ephemeral / Dynamic (49152–65535)", "System Port"], ans: 2, exp: "51422 nằm trong dải 49152–65535, là cổng tạm được hệ điều hành cấp cho phía máy khách." },
        { q: "Giao thức nào dùng để quản trị từ xa thiết bị mạng có mã hóa an toàn?", opts: ["Telnet (23)", "HTTP (80)", "SSH (22)", "FTP (21)"], ans: 2, exp: "SSH (Secure Shell, cổng 22/TCP) mã hóa toàn bộ phiên làm việc, thay thế cho Telnet (23) không mã hóa." }
      ]
    },
    {
      id: 3,
      code: "Chương 3",
      title: "Tầng Giao vận (TCP & UDP)",
      duration: "30 phút",
      practiceHref: "student-packet-sim.html",
      practiceLabel: "Thực hành: So sánh HTTP vs DNS",
      analogy: "TCP giống như gửi thư bảo đảm có ký nhận: gọi điện hẹn trước (bắt tay 3 bước), đánh số từng trang, mất trang nào gửi lại trang đó. UDP giống như gửi bưu thiếp thường: gọn nhẹ, tốc độ cao, không chờ ký nhận.",
      objectives: [
        "So sánh chính xác TCP và UDP về cấu trúc header, độ tin cậy, tốc độ và ứng dụng thực tế.",
        "Vẽ và giải thích được sơ đồ bắt tay 3 bước TCP (SYN → SYN-ACK → ACK).",
        "Hiểu khái niệm Kiểm soát luồng (Flow Control) và Kiểm soát tắc nghẽn (Congestion Control)."
      ],
      diagram: `<svg viewBox="0 0 720 185" style="width:100%;height:auto;display:block;">
        <rect x="60" y="14" width="120" height="32" rx="8" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.5"/>
        <text x="120" y="34" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">Client (PC-01)</text>
        <rect x="540" y="14" width="120" height="32" rx="8" fill="#ecfdf5" stroke="#047857" stroke-width="1.5"/>
        <text x="600" y="34" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">Server (WEB)</text>
        <line x1="120" y1="46" x2="120" y2="175" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 3"/>
        <line x1="600" y1="46" x2="600" y2="175" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 3"/>
        <line x1="120" y1="72" x2="594" y2="92" stroke="#1d4ed8" stroke-width="2.2"/>
        <text x="360" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">1. SYN (Seq = x) — Xin thiết lập kết nối</text>
        <line x1="600" y1="108" x2="126" y2="128" stroke="#047857" stroke-width="2.2"/>
        <text x="360" y="110" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">2. SYN-ACK (Seq = y, Ack = x + 1) — Đồng ý</text>
        <line x1="120" y1="144" x2="594" y2="164" stroke="#6d28d9" stroke-width="2.2"/>
        <text x="360" y="146" text-anchor="middle" font-size="11" font-weight="700" fill="#6d28d9">3. ACK (Seq = x + 1, Ack = y + 1) — Kết nối ESTABLISHED</text>
      </svg>`,
      sections: [
        {
          id: "c3-s1",
          heading: "3.1. Bắt tay 3 bước TCP (3-Way Handshake) & Đóng kết nối",
          body: "<p>Trước khi truyền dữ liệu HTTP hay FTP, TCP thiết lập phiên hai chiều qua 3 gói tin (<code>SYN</code> → <code>SYN-ACK</code> → <code>ACK</code>) để đồng bộ số thứ tự (Sequence Number) và kích thước cửa sổ nhận (Window Size). Khi truyền xong, hai bên đóng kết nối an toàn qua 4 bước dùng cờ <code>FIN</code> và <code>ACK</code> (<code>FIN → ACK → FIN → ACK</code>).</p>"
        },
        {
          id: "c3-s2",
          heading: "3.2. Kiểm soát luồng vs Kiểm soát tắc nghẽn",
          body: "<ul><li><strong>Flow Control (Kiểm soát luồng):</strong> Bảo vệ <em>máy nhận</em> không bị tràn bộ đệm (buffer) nếu máy gửi phát quá nhanh (dùng trường <code>rwnd</code>).</li><li><strong>Congestion Control (Kiểm soát tắc nghẽn):</strong> Bảo vệ <em>hạ tầng mạng</em> (Router) không bị quá tải bằng cơ chế Slow Start, Congestion Avoidance và giảm cửa sổ <code>cwnd</code> khi mất gói.</li></ul>"
        }
      ],
      table: {
        headers: ["Tiêu chí", "TCP", "UDP"],
        rows: [
          ["Kiểu kết nối", "Hướng kết nối (bắt tay 3 bước)", "Không kết nối (connectionless)"],
          ["Kích thước Header", "20 – 60 bytes", "Cố định 8 bytes (rất nhẹ)"],
          ["Độ tin cậy", "Cao (ACK, truyền lại, đúng thứ tự)", "Không đảm bảo (best-effort)"],
          ["Tốc độ", "Chậm hơn do overhead", "Rất nhanh, độ trễ thấp"],
          ["Ứng dụng điển hình", "HTTP/HTTPS, FTP, SSH, Email", "DNS, DHCP, Video Call, Game Online"]
        ]
      },
      summary: "Ghi nhớ: Chọn TCP khi cần ĐÚNG & ĐỦ (web, file, ngân hàng). Chọn UDP khi cần NHANH & THỜI GIAN THỰC (DNS, livestream, gọi thoại).",
      quiz: [
        { q: "Trình tự đúng của quá trình bắt tay 3 bước TCP là gì?", opts: ["ACK → SYN → FIN", "SYN → SYN-ACK → ACK", "SYN → ACK → FIN", "HELLO → OK → DATA"], ans: 1, exp: "Client gửi SYN, Server phản hồi SYN-ACK, Client xác nhận lại bằng ACK để vào trạng thái ESTABLISHED." },
        { q: "Kích thước Header cố định của UDP là bao nhiêu byte?", opts: ["8 bytes", "20 bytes", "32 bytes", "64 bytes"], ans: 0, exp: "UDP chỉ có 4 trường (Src Port, Dst Port, Length, Checksum), mỗi trường 2 bytes = 8 bytes." },
        { q: "Ứng dụng nào ưu tiên dùng UDP thay vì TCP?", opts: ["Tải tệp PDF qua HTTPS", "Truy vấn tên miền DNS & gọi video Zoom", "Đăng nhập SSH vào server", "Gửi email qua SMTP"], ans: 1, exp: "DNS và Video Call cần độ trễ thấp, chấp nhận mất vài khung hình nhỏ hơn là dừng chờ truyền lại." }
      ]
    },
    {
      id: 4,
      code: "Chương 4",
      title: "Tầng Mạng, Địa chỉ IPv4 & Chia Subnet",
      duration: "45 phút",
      practiceHref: "student-network-calculation.html",
      practiceLabel: "Thực hành: Bảng tính Subnet 32-bit",
      analogy: "Chia subnet giống như quy hoạch một khu đất lớn (1 dải IP) thành nhiều lô nhỏ vừa đủ cho từng phòng ban (Kế toán 30 máy, Kỹ thuật 60 máy) để không lãng phí IP và giảm miền quảng bá.",
      objectives: [
        "Hiểu cấu trúc IPv4 32-bit, phân lớp A/B/C và 3 dải địa chỉ Private IP (RFC 1918).",
        "Tính thành thạo Network ID, Broadcast, Subnet Mask và số host hợp lệ (2^h - 2).",
        "Sử dụng bảng tra nhanh CIDR (/24 → /30) và giải được Case Study chia subnet văn phòng."
      ],
      diagram: `<svg viewBox="0 0 720 120" style="width:100%;height:auto;display:block;">
        <text x="360" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Cấu trúc IPv4 32-bit — Ví dụ: 192.168.10.45 /26</text>
        <rect x="20" y="34" width="160" height="44" rx="6" fill="#eff6ff" stroke="#1d4ed8"/><text x="100" y="54" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">192</text><text x="100" y="70" text-anchor="middle" font-size="10" font-family="monospace" fill="#475569">11000000 (8 bit)</text>
        <rect x="192" y="34" width="160" height="44" rx="6" fill="#eff6ff" stroke="#1d4ed8"/><text x="272" y="54" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">168</text><text x="272" y="70" text-anchor="middle" font-size="10" font-family="monospace" fill="#475569">10101000 (8 bit)</text>
        <rect x="364" y="34" width="160" height="44" rx="6" fill="#eff6ff" stroke="#1d4ed8"/><text x="444" y="54" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">10</text><text x="444" y="70" text-anchor="middle" font-size="10" font-family="monospace" fill="#475569">00001010 (8 bit)</text>
        <rect x="536" y="34" width="44" height="44" rx="6" fill="#eff6ff" stroke="#1d4ed8"/><text x="558" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">00</text><text x="558" y="70" text-anchor="middle" font-size="9" fill="#1d4ed8">2 bit</text>
        <rect x="582" y="34" width="118" height="44" rx="6" fill="#ecfdf5" stroke="#047857"/><text x="641" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">101101</text><text x="641" y="70" text-anchor="middle" font-size="9" fill="#047857">6 bit Host</text>
        <text x="300" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">← 26 bit Network (Phần mạng cố định) →</text>
        <text x="641" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">6 bit Host</text>
      </svg>`,
      sections: [
        {
          id: "c4-s1",
          heading: "4.1. Địa chỉ IPv4 & 3 dải Private IP (RFC 1918)",
          body: "<p>Mỗi địa chỉ IPv4 dài <strong>32 bit</strong>, chia thành 4 octet (mỗi octet 8 bit, giá trị 0–255). Ba dải Private IP dùng miễn phí trong mạng nội bộ LAN (không định tuyến trực tiếp ra Internet) là:</p><ul><li><strong>Lớp A:</strong> <code>10.0.0.0 – 10.255.255.255</code> (<code>10.0.0.0/8</code>)</li><li><strong>Lớp B:</strong> <code>172.16.0.0 – 172.31.255.255</code> (<code>172.16.0.0/12</code>)</li><li><strong>Lớp C:</strong> <code>192.168.0.0 – 192.168.255.255</code> (<code>192.168.0.0/16</code>)</li></ul>"
        },
        {
          id: "c4-s2",
          heading: "4.2. Case Study: Giải mẫu từng bước 192.168.10.45 /26",
          body: "<p>Đây là dạng bài tập cốt lõi nhất của chương (tham chiếu Prompt 1):</p><ol><li><strong>Số bit host:</strong> <code>h = 32 - 26 = 6</code> bit.</li><li><strong>Subnet Mask:</strong> Mượn thêm 2 bit ở octet cuối (128 + 64 = 192) → <code>255.255.255.192</code>.</li><li><strong>Bước nhảy (Block size):</strong> <code>256 - 192 = 64</code> → 4 mạng con là: <code>.0–.63</code>, <code>.64–.127</code>, <code>.128–.191</code>, <code>.192–.255</code>.</li><li><strong>Xác định khối chứa 45:</strong> 45 nằm trong khối <code>0..63</code> → <strong>Network ID = 192.168.10.0/26</strong>, <strong>Broadcast = 192.168.10.63</strong>.</li><li><strong>Số host hợp lệ:</strong> <code>2^6 - 2 = 62</code> host (gán từ <code>192.168.10.1</code> đến <code>192.168.10.62</code>).</li></ol>"
        }
      ],
      table: {
        headers: ["CIDR", "Subnet Mask", "Bit host (h)", "Bước nhảy", "Số host hợp lệ (2^h - 2)"],
        rows: [
          ["/24", "255.255.255.0", "8", "256", "254"],
          ["/25", "255.255.255.128", "7", "128", "126"],
          ["/26", "255.255.255.192", "6", "64", "62"],
          ["/27", "255.255.255.224", "5", "32", "30"],
          ["/28", "255.255.255.240", "4", "16", "14"],
          ["/29", "255.255.255.248", "3", "8", "6"],
          ["/30", "255.255.255.252", "2", "4", "2 (nối Router–Router)"]
        ]
      },
      summary: "Ghi nhớ: Bước nhảy = 256 - (octet mask khác 255). Luôn trừ 2 địa chỉ đầu (Network) và cuối (Broadcast) khi đếm số host!",
      quiz: [
        { q: "Mạng con /27 có tối đa bao nhiêu địa chỉ IP gán được cho máy tính (host)?", opts: ["32", "30", "62", "14"], ans: 1, exp: "h = 32 - 27 = 5 bit host → 2^5 - 2 = 30 host hợp lệ." },
        { q: "Địa chỉ 172.16.45.130/25 thuộc mạng (Network ID) nào?", opts: ["172.16.45.0", "172.16.45.64", "172.16.45.128", "172.16.45.192"], ans: 2, exp: "/25 có bước nhảy 128 (0–127 và 128–255). Vì 130 >= 128 nên thuộc mạng 172.16.45.128/25." },
        { q: "Tiền tố CIDR nào tiết kiệm nhất cho đường nối điểm-điểm giữa 2 Router?", opts: ["/24", "/28", "/29", "/30"], ans: 3, exp: "/30 cho đúng 2^2 - 2 = 2 host hợp lệ, vừa khớp 2 cổng của 2 Router." }
      ]
    },
    {
      id: 5,
      code: "Chương 5",
      title: "Tầng Liên kết dữ liệu & Thiết kế Tô pô LAN",
      duration: "40 phút",
      practiceHref: "student-topology-editor.html",
      practiceLabel: "Thực hành: Vẽ sơ đồ Topology",
      analogy: "Hub giống chiếc loa phóng thanh (ai nói cả phòng đều nghe, dễ ồn ào xung đột); Switch giống tổng đài thông minh nối riêng 2 người nói chuyện; Router là cánh cổng kết nối ra khu vực khác.",
      objectives: [
        "Đọc hiểu cấu trúc khung Ethernet II (Dst MAC, Src MAC, EtherType, Payload, FCS).",
        "Giải thích cơ chế giao thức ARP (tìm địa chỉ MAC khi đã biết IP) và bảng MAC Table của Switch.",
        "So sánh Hub (L1), Switch (L2) và Router (L3) về miền xung đột và miền quảng bá.",
        "Áp dụng giải Case Study thiết kế mạng văn phòng 8 máy + 1 Server (tham chiếu Prompt 3)."
      ],
      diagram: `<svg viewBox="0 0 720 96" style="width:100%;height:auto;display:block;">
        <text x="360" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Cấu trúc Khung Ethernet II (Tầng 2 — Data Link)</text>
        <rect x="14" y="30" width="90" height="46" rx="5" fill="#f1f5f9" stroke="#64748b"/><text x="59" y="51" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">Preamble</text><text x="59" y="66" text-anchor="middle" font-size="9" fill="#64748b">8 bytes</text>
        <rect x="108" y="30" width="110" height="46" rx="5" fill="#fffbeb" stroke="#b45309"/><text x="163" y="51" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">Dst MAC</text><text x="163" y="66" text-anchor="middle" font-size="9" fill="#64748b">6 bytes</text>
        <rect x="222" y="30" width="110" height="46" rx="5" fill="#fffbeb" stroke="#b45309"/><text x="277" y="51" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">Src MAC</text><text x="277" y="66" text-anchor="middle" font-size="9" fill="#64748b">6 bytes</text>
        <rect x="336" y="30" width="76" height="46" rx="5" fill="#eff6ff" stroke="#1d4ed8"/><text x="374" y="51" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">Type</text><text x="374" y="66" text-anchor="middle" font-size="9" fill="#64748b">2 bytes</text>
        <rect x="416" y="30" width="210" height="46" rx="5" fill="#ecfdf5" stroke="#047857"/><text x="521" y="51" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">Payload (IP Packet)</text><text x="521" y="66" text-anchor="middle" font-size="9" fill="#64748b">46 – 1500 bytes (MTU)</text>
        <rect x="630" y="30" width="76" height="46" rx="5" fill="#fef2f2" stroke="#b91c1c"/><text x="668" y="51" text-anchor="middle" font-size="10" font-weight="700" fill="#b91c1c">FCS</text><text x="668" y="66" text-anchor="middle" font-size="9" fill="#64748b">4 bytes</text>
      </svg>`,
      sections: [
        {
          id: "c5-s1",
          heading: "5.1. Địa chỉ MAC & Giao thức ARP",
          body: "<p>Địa chỉ MAC dài <strong>48 bit</strong> (12 ký tự hexa, ví dụ <code>AA:11:22:33:44:01</code>), gắn cố định vào card mạng NIC. Khi PC-01 biết IP của Router là <code>192.168.1.1</code> nhưng chưa biết MAC, nó gửi gói <strong>ARP Request (Broadcast)</strong> hỏi toàn LAN; Router trả lời bằng <strong>ARP Reply (Unicast)</strong> chứa MAC của mình.</p>"
        },
        {
          id: "c5-s2",
          heading: "5.2. Case Study: Thiết kế mạng văn phòng 8 máy + 1 Server (Prompt 3)",
          body: "<p>Để thiết kế sơ đồ chuẩn cho văn phòng 8 PC và 1 Server nội bộ:</p><ol><li><strong>Bước 1 — Chọn thiết bị trung tâm:</strong> Chọn <strong>1 Switch 16 hoặc 24 cổng</strong> (tổng cần tối thiểu 10 cổng: 8 PC + 1 Server + 1 Router + dự phòng). Không dùng Hub vì Hub gộp chung miền xung đột làm nghẽn mạng.</li><li><strong>Bước 2 — Thêm Router biên:</strong> Nối 1 cổng của Switch lên <strong>Router (192.168.10.1/24)</strong> để làm Default Gateway ra Internet (hoặc tách nhánh nếu có 2 phòng ban).</li><li><strong>Bước 3 — Quy hoạch IP nhất quán:</strong> Router <code>.1</code>, Server <code>.10</code> (IP tĩnh), 8 PC từ <code>.21</code> đến <code>.28</code> — toàn bộ cùng mạng <code>192.168.10.0/24</code> (hoặc <code>/28</code> có 14 host nếu muốn tiết kiệm IP).</li><li><strong>Bước 4 — Bài tập nhỏ:</strong> Mở <strong>Topology Editor</strong>, thử vẽ lại mô hình trên và bấm nút <em>Kiểm tra lỗi</em> để xác nhận không trùng IP hay cô lập thiết bị!</li></ol>"
        }
      ],
      table: {
        headers: ["Thiết bị", "Tầng OSI", "Miền xung đột", "Miền quảng bá", "Vai trò chính"],
        rows: [
          ["Hub", "L1 (Physical)", "1 miền chung", "1 miền chung", "Khuếch đại bit, đã lỗi thời"],
          ["Switch", "L2 (Data Link)", "Tách theo từng cổng", "1 miền chung (trừ VLAN)", "Kết nối PC/Server trong LAN"],
          ["Router", "L3 (Network)", "Tách theo từng cổng", "Tách theo từng cổng", "Định tuyến giữa các LAN & Internet"]
        ]
      },
      summary: "Ghi nhớ: Switch tách miền xung đột (Collision Domain); Router tách cả miền xung đột lẫn miền quảng bá (Broadcast Domain).",
      quiz: [
        { q: "Giao thức ARP dùng để làm gì?", opts: ["Cấp phát IP tự động", "Dịch tên miền sang IP", "Tìm địa chỉ MAC khi đã biết IP", "Mã hóa dữ liệu HTTP"], ans: 2, exp: "ARP (Address Resolution Protocol) giúp tìm MAC tương ứng của một IP trong cùng mạng LAN." },
        { q: "Cho văn phòng 8 PC + 1 Server + 1 Router, nên chọn thiết bị gom dây nào?", opts: ["Hub 8 cổng", "Switch 16 hoặc 24 cổng", "2 Router nối nhau không cần Switch", "Repeater"], ans: 1, exp: "Switch 16/24 cổng đủ số cổng (cần 10 cổng + dự phòng) và tách miền xung đột tốt hơn Hub." },
        { q: "Trường FCS (4 bytes) ở cuối khung Ethernet II dùng để làm gì?", opts: ["Lưu địa chỉ IP", "Kiểm tra lỗi toàn vẹn khung dữ liệu", "Xác định số cổng TCP", "Định tuyến gói tin"], ans: 1, exp: "FCS (Frame Check Sequence) dùng mã CRC-32 để phát hiện khung bị lỗi bit trong quá trình truyền." }
      ]
    }
  ];

  function getCompleted() {
    try { return JSON.parse(localStorage.getItem(DONE_KEY) || "[1]"); }
    catch { return [1]; }
  }

  function saveCompleted(arr) {
    localStorage.setItem(DONE_KEY, JSON.stringify(arr));
  }

  function initLessonsPage() {
    const params = new URLSearchParams(location.search);
    let activeId = Number(params.get("chapter")) || 1;
    if (!CHAPTERS.some((c) => c.id === activeId)) activeId = 1;

    const listEl = document.getElementById("lessonChapterList");
    const contentEl = document.getElementById("lessonContentArea");
    const tocEl = document.getElementById("lessonTocArea");
    const pctEl = document.getElementById("lessonProgressPct");
    const barEl = document.getElementById("lessonProgressBar");

    function render() {
      const done = getCompleted();
      const pct = Math.round((done.length / CHAPTERS.length) * 100);
      if (pctEl) pctEl.textContent = `${done.length}/${CHAPTERS.length} (${pct}%)`;
      if (barEl) barEl.style.width = `${pct}%`;

      listEl.innerHTML = CHAPTERS.map((c) => {
        const isDone = done.includes(c.id);
        const isCur = c.id === activeId;
        return `
          <div class="thm-task-card ${isCur ? "active" : ""} ${isDone ? "done" : ""}" data-chap="${c.id}">
            <div class="flex justify-between items-center mb-1">
              <span class="badge ${isCur ? "badge-primary" : "badge-neutral"}">${c.code}</span>
              ${isDone ? `<span class="badge badge-success">Đã học</span>` : `<span class="text-sm text-muted">${c.duration}</span>`}
            </div>
            <div class="fw-bold text-sm">${c.title}</div>
          </div>`;
      }).join("");

      listEl.querySelectorAll("[data-chap]").forEach((el) => {
        el.addEventListener("click", () => {
          activeId = Number(el.dataset.chap);
          history.replaceState(null, "", `?chapter=${activeId}`);
          render();
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
      });

      const ch = CHAPTERS.find((c) => c.id === activeId);
      const isDone = done.includes(ch.id);
      const heroGrads = {
        1: "linear-gradient(135deg, #312e81 0%, #4f46e5 55%, #2563eb 100%)",
        2: "linear-gradient(135deg, #78350f 0%, #b45309 50%, #4338ca 100%)",
        3: "linear-gradient(135deg, #4c1d95 0%, #6d28d9 55%, #1d4ed8 100%)",
        4: "linear-gradient(135deg, #064e3b 0%, #059669 55%, #0d9488 100%)",
        5: "linear-gradient(135deg, #0f172a 0%, #334155 50%, #4338ca 100%)"
      };

      contentEl.innerHTML = `
        <article class="card lesson-article">
          <div class="chapter-hero" style="background:${heroGrads[ch.id] || heroGrads[1]}">
            <div class="flex justify-between items-center flex-wrap gap-2">
              <span class="badge" style="background:rgba(255,255,255,0.18);color:#fff;">${ch.code} · CSE204 · ${ch.duration}</span>
              <span class="badge" style="background:rgba(255,255,255,0.18);color:#fff;">${isDone ? "Đã hoàn thành" : "Chưa hoàn thành"}</span>
            </div>
            <h2>${ch.title}</h2>
            <p>${ch.objectives[0]}</p>
          </div>
          <div class="alert alert-info"><strong>Ẩn dụ trực quan:</strong> ${ch.analogy}</div>

          <h3 id="sec-obj">Mục tiêu bài học</h3>
          <ul style="padding-left:20px;">${ch.objectives.map((o) => `<li>${o}</li>`).join("")}</ul>

          <h3 id="sec-diag">Sơ đồ minh họa trực quan</h3>
          <div class="lesson-diagram">${ch.diagram}</div>

          ${ch.sections.map((s) => `<h3 id="${s.id}">${s.heading}</h3>${s.body}`).join("")}

          <h3 id="sec-table">Bảng tổng hợp & Tra cứu nhanh</h3>
          <div class="table-wrap mb-3">
            <table class="data-table">
              <thead><tr>${ch.table.headers.map((h) => `<th>${h}</th>`).join("")}</tr></thead>
              <tbody>${ch.table.rows.map((r) => `<tr>${r.map((cell, i) => `<td class="${i === 0 ? "fw-bold" : "text-muted"}">${cell}</td>`).join("")}</tr>`).join("")}</tbody>
            </table>
          </div>

          <div class="alert alert-success"><strong>Ghi nhớ trọng tâm ôn thi:</strong> ${ch.summary}</div>

          <h3 id="sec-quiz">Kiểm tra nhanh cuối chương (${ch.quiz.length} câu)</h3>
          <div id="checkpointWrap">
            ${ch.quiz.map((item, qi) => `
              <div class="checkpoint-card" data-qi="${qi}">
                <div class="fw-bold text-sm mb-2">Câu ${qi + 1}: ${item.q}</div>
                ${item.opts.map((opt, oi) => `<button type="button" class="checkpoint-opt" data-oi="${oi}">${opt}</button>`).join("")}
                <div class="text-sm mt-2" id="qexp-${qi}" style="display:none;"></div>
              </div>`).join("")}
          </div>

          <div class="flex justify-between items-center flex-wrap gap-2 mt-4" style="padding-top:16px;border-top:1px solid var(--border);">
            <button type="button" class="btn btn-secondary btn-sm" id="prevChapBtn" ${ch.id === 1 ? "disabled" : ""}>Chương trước</button>
            <div class="flex gap-2 flex-wrap">
              <button type="button" class="btn ${isDone ? "btn-secondary" : "btn-success"} btn-sm" id="toggleDoneBtn">${isDone ? "Bỏ đánh dấu đã học" : "Đánh dấu hoàn thành chương"}</button>
              <a class="btn btn-primary btn-sm" href="${ch.practiceHref}">${ch.practiceLabel}</a>
            </div>
            <button type="button" class="btn btn-secondary btn-sm" id="nextChapBtn" ${ch.id === CHAPTERS.length ? "disabled" : ""}>Chương tiếp theo</button>
          </div>
        </article>`;

      if (tocEl) {
        tocEl.innerHTML = `
          <div class="card toc-box">
            <div class="sidebar-group-title" style="padding-left:0;">Mục lục chương này</div>
            <a class="toc-link" href="#sec-obj">Mục tiêu bài học</a>
            <a class="toc-link" href="#sec-diag">Sơ đồ minh họa</a>
            ${ch.sections.map((s) => `<a class="toc-link" href="#${s.id}">${s.heading}</a>`).join("")}
            <a class="toc-link" href="#sec-table">Bảng tra cứu</a>
            <a class="toc-link" href="#sec-quiz">Kiểm tra nhanh</a>
            <a class="btn btn-primary btn-sm mt-3" href="${ch.practiceHref}" style="width:100%;">${ch.practiceLabel}</a>
          </div>`;
      }

      contentEl.querySelectorAll(".checkpoint-card").forEach((card) => {
        const qi = Number(card.dataset.qi);
        const item = ch.quiz[qi];
        const expEl = document.getElementById(`qexp-${qi}`);
        card.querySelectorAll(".checkpoint-opt").forEach((btn) => {
          btn.addEventListener("click", () => {
            const oi = Number(btn.dataset.oi);
            card.querySelectorAll(".checkpoint-opt").forEach((b, idx) => {
              b.classList.remove("correct", "wrong");
              if (idx === item.ans) b.classList.add("correct");
              else if (idx === oi && oi !== item.ans) b.classList.add("wrong");
            });
            expEl.style.display = "block";
            expEl.style.color = oi === item.ans ? "var(--success)" : "var(--danger)";
            expEl.innerHTML = `<strong>${oi === item.ans ? "Chính xác!" : "Chưa đúng."}</strong> ${item.exp}`;
          });
        });
      });

      document.getElementById("prevChapBtn")?.addEventListener("click", () => { if (activeId > 1) { activeId--; render(); window.scrollTo(0, 0); } });
      document.getElementById("nextChapBtn")?.addEventListener("click", () => { if (activeId < CHAPTERS.length) { activeId++; render(); window.scrollTo(0, 0); } });
      document.getElementById("toggleDoneBtn")?.addEventListener("click", () => {
        const cur = getCompleted();
        const next = cur.includes(ch.id) ? cur.filter((x) => x !== ch.id) : [...cur, ch.id];
        saveCompleted(next);
        window.NetWizUI.toast(next.includes(ch.id) ? `Đã hoàn thành ${ch.code}` : `Đã bỏ đánh dấu ${ch.code}`, "success");
        render();
      });
    }

    render();
  }

  window.NetWizLessons = { initLessonsPage, getCompleted, CHAPTER_COUNT: CHAPTERS.length };
})();
