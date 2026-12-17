window.NETWIZ_CHAPTERS = window.NETWIZ_CHAPTERS || [];

window.NETWIZ_CHAPTERS.push(
  {
    id: 3,
    code: "Chương 3",
    title: "Tầng Giao vận (TCP & UDP)",
    duration: "90 phút · 4 bài",
    grad: "linear-gradient(135deg, #4c1d95 0%, #6d28d9 55%, #1d4ed8 100%)",
    practiceHref: "student-packet-sim.html?lab=ch3",
    practiceLabel: "Vào Lab Chương 3: Thực hành TCP vs UDP",
    analogy: "TCP giống như gửi thư bảo đảm có ký nhận: gọi điện hẹn trước (bắt tay 3 bước), đánh số từng trang, mất trang nào gửi lại trang đó và giảm tốc độ nếu người nhận đọc không kịp. UDP giống như gửi bưu thiếp thường: gọn nhẹ, tốc độ cao, không chờ ký nhận.",
    objectives: [
      "Hiểu cơ chế dồn kênh (Multiplexing) và phân kênh (Demultiplexing) dựa trên bộ 2 giá trị (UDP) và bộ 4 giá trị (TCP).",
      "Phân tích được cấu trúc Header UDP (8 bytes), cách tính Checksum 16-bit và lý do ứng dụng chọn UDP.",
      "Nắm vững nguyên lý truyền dữ liệu tin cậy (RDT): ACK, NAK, số thứ tự, timer, Go-Back-N vs Selective Repeat.",
      "Trình bày được cấu trúc Segment TCP (20–60 bytes), bắt tay 3 bước (SYN/SYN-ACK/ACK) và đóng kết nối 4 bước (FIN/ACK).",
      "Phân biệt chính xác Kiểm soát luồng (Flow Control — rwnd) và Kiểm soát tắc nghẽn (Congestion Control — cwnd, AIMD, Slow Start)."
    ],
    lessons: [
      {
        id: "3.1",
        title: "Dồn kênh, Phân kênh & Giao thức UDP",
        duration: "20 phút",
        html: `
          <p>Trong khi tầng Mạng (L3) cung cấp giao tiếp logic giữa <strong>hai máy chủ (host-to-host)</strong>, tầng Giao vận (L4) cung cấp giao tiếp logic giữa <strong>hai tiến trình ứng dụng (process-to-process)</strong> chạy trên các máy chủ khác nhau. Cũng giống tầng Ứng dụng, tầng Giao vận <em>chỉ chạy trên các thiết bị đầu cuối</em>, không chạy trên Router.</p>
          <h4>3.1.1. Dồn kênh (Multiplexing) &amp; Phân kênh (Demultiplexing)</h4>
          <ul>
            <li><strong>Dồn kênh (ở máy gửi):</strong> Thu thập dữ liệu từ nhiều Socket ứng dụng khác nhau, bọc thêm Header giao vận (chứa số cổng nguồn/đích) rồi đẩy xuống tầng Mạng.</li>
            <li><strong>Phân kênh (ở máy nhận):</strong> Đọc số cổng trong Header để giao đúng Segment cho Socket đang chờ:
              <ul>
                <li><strong>UDP (phân kênh không kết nối):</strong> Socket được định danh bởi <strong>bộ 2 giá trị</strong> <code>(IP đích, Port đích)</code>. Hai Client khác nhau gửi tới cùng <code>10.0.0.100:53</code> sẽ đi vào <em>cùng một Socket</em>.</li>
                <li><strong>TCP (phân kênh hướng kết nối):</strong> Socket được định danh bởi <strong>bộ 4 giá trị</strong> <code>(IP nguồn, Port nguồn, IP đích, Port đích)</code>. Do đó Web Server có thể phục vụ hàng nghìn người dùng đồng thời trên cùng cổng 80 bằng hàng nghìn Socket riêng biệt!</li>
              </ul>
            </li>
          </ul>
          <h4>3.1.2. Cấu trúc Header UDP (8 bytes) &amp; Checksum</h4>
          <p>UDP (RFC 768) là giao thức giao vận tối giản nhất (<em>best-effort</em>): không bắt tay, không trạng thái, không đảm bảo thứ tự hay mất gói. Header của UDP cố định chỉ <strong>8 bytes</strong> gồm 4 trường (mỗi trường 2 bytes = 16 bit): <code>Source Port</code>, <code>Destination Port</code>, <code>Length</code> (tổng byte của header + data) và <code>Checksum</code> (kiểm lỗi bit).</p>
          <div class="callout-formula">
            <strong>Cách tính UDP Checksum (cộng bù 1 — 1's complement):</strong>
            <p class="text-sm text-muted mt-1" style="margin-bottom:0;">Cộng tất cả các từ 16-bit lại với nhau (nếu tràn nhớ bit thứ 17 thì cộng vòng bit đó về bit cuối — <em>wraparound</em>), sau đó <strong>đảo bit (0↔1)</strong>. Tại máy nhận, cộng tất cả các từ dữ liệu với Checksum: nếu không có lỗi, kết quả sẽ là <strong>toàn bit 1</strong> (<code>11111111 11111111</code>).</p>
          </div>
          <p>Tại sao DNS, DHCP, SNMP, gọi video Zoom và game online vẫn chọn UDP? Vì UDP <strong>không tốn trễ bắt tay</strong>, <strong>Header siêu nhẹ</strong> (8 bytes vs 20+ bytes của TCP), và <strong>không bị kìm tốc độ</strong> bởi cơ chế kiểm soát tắc nghẽn của TCP.</p>
        `
      },
      {
        id: "3.2",
        title: "Nguyên lý Truyền tin cậy: Stop-and-Wait, GBN & SR",
        duration: "25 phút",
        html: `
          <p>Vì tầng Mạng (IP) bên dưới là <em>không tin cậy</em> (có thể làm mất gói, lỗi bit hoặc xáo trộn thứ tự), TCP phải tự xây dựng cơ chế truyền tin cậy (<strong>RDT — Reliable Data Transfer</strong>) dựa trên 3 công cụ cốt lõi: <strong>Checksum</strong> (phát hiện lỗi), <strong>ACK / Số thứ tự Seq</strong> (xác nhận &amp; chống trùng) và <strong>Đồng hồ đếm ngược Timer</strong> (phát hiện mất gói để truyền lại).</p>
          <h4>3.2.1. Hạn chế của Stop-and-Wait &amp; Kỹ thuật Pipelining</h4>
          <p>Trong <strong>Stop-and-Wait</strong>, máy gửi phát 1 gói rồi ngồi chờ ACK quay về mới gửi gói tiếp theo. Với đường truyền tốc độ cao (<code>R = 1 Gbps</code>), gói <code>L = 8.000 bits</code> (<code>d_trans = 0,008 ms</code>) và <code>RTT = 30 ms</code>, hiệu suất sử dụng đường truyền cực kỳ thấp:</p>
          <div class="callout-formula">
            <div class="mono">U_sender = (L / R) / (RTT + L / R) = 0,008 / 30,008 ≈ 0,00027 (0,027%)</div>
          </div>
          <p>Giải pháp là <strong>Pipelining (Đường ống)</strong>: cho phép gửi liên tiếp tối đa <code>N</code> gói tin (kích thước cửa sổ <em>Window Size</em>) chưa được xác nhận. Có hai chiến lược xử lý khi xảy ra mất gói:</p>
          <div class="table-wrap mb-3"><table class="data-table">
            <thead><tr><th>Tiêu chí</th><th>Go-Back-N (GBN)</th><th>Selective Repeat (SR)</th></tr></thead>
            <tbody>
              <tr><td class="fw-bold">Loại xác nhận ACK</td><td><strong>ACK tích lũy (Cumulative ACK):</strong> <code>ACK(n)</code> xác nhận đã nhận đủ mọi gói tới <code>n</code>.</td><td><strong>ACK riêng lẻ (Individual ACK):</strong> Xác nhận từng gói nhận đúng riêng biệt.</td></tr>
              <tr><td class="fw-bold">Bộ đệm máy nhận</td><td>Không đệm gói đến sai thứ tự (hủy bỏ luôn và gửi lại ACK cũ).</td><td>Có đệm các gói đến sai thứ tự để chờ gói bị mất tới bù vào.</td></tr>
              <tr><td class="fw-bold">Khi mất gói số 2 (gửi 0..4)</td><td>Hết timer sẽ <strong>gửi lại toàn bộ</strong> gói 2, 3 và 4.</td><td><strong>Chỉ gửi lại duy nhất</strong> gói số 2 bị mất (mỗi gói có timer riêng).</td></tr>
              <tr><td class="fw-bold">Số lượng Timer</td><td>1 timer duy nhất cho gói cũ nhất chưa được ACK.</td><td>Mỗi gói chưa được ACK có 1 timer logic riêng.</td></tr>
            </tbody>
          </table></div>
        `
      },
      {
        id: "3.3",
        title: "Cấu trúc TCP, Bắt tay 3 bước & Đóng kết nối",
        duration: "25 phút",
        html: `
          <p><strong>TCP (Transmission Control Protocol)</strong> là giao thức hướng kết nối (<em>connection-oriented</em>), song công toàn phần (<em>full-duplex</em>), điểm–điểm (1 gửi – 1 nhận). Header TCP có kích thước tối thiểu <strong>20 bytes</strong> (tối đa 60 bytes nếu có trường Options), chứa các trường quan trọng: <code>Src/Dst Port</code>, <code>Sequence Number</code> (32-bit, đánh số theo <em>byte đầu tiên</em> của dữ liệu), <code>Ack Number</code> (32-bit, số thứ tự <em>byte tiếp theo mong đợi</em>), các cờ điều khiển (<code>SYN, ACK, FIN, RST, PSH, URG</code>), <code>Receive Window (rwnd)</code> và <code>Checksum</code>.</p>
          <div class="lesson-diagram"><svg viewBox="0 0 720 185" style="width:100%;height:auto;display:block;">
            <rect x="60" y="14" width="120" height="32" rx="8" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.5"/>
            <text x="120" y="34" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">Client (PC-01)</text>
            <rect x="540" y="14" width="120" height="32" rx="8" fill="#ecfdf5" stroke="#047857" stroke-width="1.5"/>
            <text x="600" y="34" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">Server (WEB)</text>
            <line x1="120" y1="46" x2="120" y2="175" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 3"/>
            <line x1="600" y1="46" x2="600" y2="175" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 3"/>
            <line x1="120" y1="72" x2="594" y2="92" stroke="#1d4ed8" stroke-width="2.2"/>
            <text x="360" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">1. SYN = 1 (Seq = x) — Xin thiết lập kết nối</text>
            <line x1="600" y1="108" x2="126" y2="128" stroke="#047857" stroke-width="2.2"/>
            <text x="360" y="110" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">2. SYN = 1, ACK = 1 (Seq = y, Ack = x + 1) — Đồng ý</text>
            <line x1="120" y1="144" x2="594" y2="164" stroke="#6d28d9" stroke-width="2.2"/>
            <text x="360" y="146" text-anchor="middle" font-size="11" font-weight="700" fill="#6d28d9">3. ACK = 1 (Seq = x + 1, Ack = y + 1) — ESTABLISHED</text>
          </svg></div>
          <div class="callout-example">
            <strong>Ví dụ tính số Seq và Ack (rất hay ra thi!):</strong>
            Client gửi 2 Segment liên tiếp: Segment 1 có <code>Seq = 100</code>, dài <strong>40 bytes</strong>; Segment 2 dài <strong>60 bytes</strong>.
            <ul>
              <li>Segment 1 chứa các byte từ <code>100</code> đến <code>139</code> → Khi Server nhận xong, Server trả về <strong><code>Ack = 140</code></strong> (tôi đang chờ byte 140!).</li>
              <li>Segment 2 bắt đầu từ <strong><code>Seq = 140</code></strong>, chứa các byte <code>140..199</code> → Server trả về <strong><code>Ack = 200</code></strong>.</li>
            </ul>
          </div>
          <h4>3.3.1. Bắt tay 3 bước &amp; Đóng kết nối 4 bước</h4>
          <ul>
            <li><strong>Thiết lập (3-Way Handshake):</strong> <code>SYN (Seq=x)</code> → <code>SYN-ACK (Seq=y, Ack=x+1)</code> → <code>ACK (Seq=x+1, Ack=y+1)</code>. Hai bên đồng bộ số thứ tự ngẫu nhiên ban đầu (ISN) và cấp phát bộ đệm trước khi truyền dữ liệu.</li>
            <li><strong>Đóng kết nối (4-Way Teardown):</strong> Vì TCP song công, mỗi chiều đóng độc lập bằng cờ <code>FIN</code>: <code>FIN → ACK → FIN → ACK</code>. Bên đóng trước chờ ở trạng thái <code>TIME_WAIT</code> (thường 2×MSL) để đảm bảo gói <code>ACK</code> cuối cùng không bị mất trên đường truyền.</li>
          </ul>
          <p><strong>Truyền lại nhanh (Fast Retransmit):</strong> Ngoài chờ hết Timeout, nếu máy gửi nhận được <strong>3 ACK trùng lặp (3 duplicate ACKs)</strong> cho cùng một byte (tức tổng cộng 4 ACK giống nhau), nó lập tức truyền lại Segment bị mất ngay mà không cần đợi timer hết giờ!</p>
        `
      },
      {
        id: "3.4",
        title: "Kiểm soát luồng vs Kiểm soát tắc nghẽn TCP",
        duration: "20 phút",
        html: `
          <p>Sinh viên rất hay nhầm lẫn hai khái niệm này trong đề thi tự luận lẫn trắc nghiệm. Dù cả hai đều giới hạn tốc độ gửi của TCP, <strong>mục tiêu bảo vệ hoàn toàn khác nhau</strong>:</p>
          <div class="table-wrap mb-3"><table class="data-table">
            <thead><tr><th>Tiêu chí</th><th>Kiểm soát luồng (Flow Control)</th><th>Kiểm soát tắc nghẽn (Congestion Control)</th></tr></thead>
            <tbody>
              <tr><td class="fw-bold">Đối tượng bảo vệ</td><td>Bảo vệ <strong>máy nhận (Receiver)</strong> không bị tràn bộ đệm (buffer).</td><td>Bảo vệ <strong>hạ tầng mạng (Router / đường truyền)</strong> không bị quá tải.</td></tr>
              <tr><td class="fw-bold">Biến điều khiển</td><td>Cửa sổ nhận <strong><code>rwnd</code></strong> (do máy nhận gửi ngược trong TCP Header).</td><td>Cửa sổ tắc nghẽn <strong><code>cwnd</code></strong> (do máy gửi tự ước lượng).</td></tr>
              <tr><td class="fw-bold">Lượng dữ liệu tối đa chưa ACK</td><td colspan="2" class="mono">LastByteSent - LastByteAcked ≤ min(cwnd, rwnd)</td></tr>
            </tbody>
          </table></div>
          <h4>3.4.1. Thuật toán Kiểm soát tắc nghẽn TCP (AIMD)</h4>
          <ul>
            <li><strong>Slow Start (Khởi động chậm):</strong> Bắt đầu <code>cwnd = 1 MSS</code>. Mỗi lần nhận ACK, <code>cwnd</code> tăng thêm 1 MSS → sau mỗi 1 RTT, <code>cwnd</code> <strong>tăng gấp đôi theo hàm mũ</strong> (1 → 2 → 4 → 8 → ...) cho tới khi chạm ngưỡng <code>ssthresh</code>.</li>
            <li><strong>Congestion Avoidance (Tránh tắc nghẽn):</strong> Khi <code>cwnd ≥ ssthresh</code>, mỗi RTT chỉ <strong>tăng tuyến tính thêm 1 MSS</strong> (<em>Additive Increase</em>) để dò dẫm băng thông.</li>
            <li><strong>Phản ứng khi mất gói (Multiplicative Decrease):</strong>
              <ul>
                <li>Nếu mất gói do <strong>Timeout</strong> (nghẽn nặng): đặt <code>ssthresh = cwnd / 2</code> và đặt lại <strong><code>cwnd = 1 MSS</code></strong> (quay về Slow Start).</li>
                <li>Nếu mất gói do <strong>3 Duplicate ACKs</strong> (TCP Reno): đặt <code>ssthresh = cwnd / 2</code> và giảm <strong><code>cwnd = cwnd / 2</code></strong> (chuyển sang Fast Recovery, mượt hơn Timeout).</li>
              </ul>
            </li>
          </ul>
          <div class="callout-exam">
            <strong>So sánh chốt hạ TCP vs UDP:</strong>
            Chọn <strong>TCP</strong> (20–60B, hướng kết nối, ACK, truyền lại) khi cần <em>ĐÚNG &amp; ĐỦ</em> (HTTP, HTTPS, FTP, SSH, Email). Chọn <strong>UDP</strong> (8B, không kết nối, best-effort) khi cần <em>NHANH &amp; THỜI GIAN THỰC</em> (DNS, DHCP, Video Call, Game Online).
          </div>
        `
      }
    ],
    lab: {
      title: "Lab 3: So sánh thực tế HTTP (TCP :80) vs DNS (UDP :53)",
      goal: "Thực hành chuyển đổi kịch bản trên phòng Lab gói tin, soi trực tiếp Header tầng L4 để phân biệt TCP và UDP và hoàn thành 4 chặng kiểm tra Chương 3.",
      steps: [
        "Bấm 'Vào Lab Chương 3' để mở Mô phỏng Gói tin ở chế độ Thực hành Chương 3.",
        "Chạy qua kịch bản HTTP (TCP :80), dừng tại Bước 2 (L4) để soi Src Port, Dst Port = 80, cờ TCP và kích thước Header.",
        "Trả lời các câu hỏi chặng về bắt tay 3 bước, số Seq/Ack và cơ chế kiểm soát luồng/tắc nghẽn.",
        "Đổi kịch bản sang DNS (UDP :53) (hoặc gõ 'nslookup netwiz.edu.vn' ở Terminal) để so sánh Header UDP 8 bytes."
      ]
    },
    summary: "Ghi nhớ Chương 3: UDP (8 bytes, bộ 2 IP:Port đích, nhanh, không tin cậy). TCP (20–60 bytes, bộ 4, bắt tay 3 bước SYN/SYN-ACK/ACK, đóng 4 bước FIN/ACK, 3 dup ACK → Fast Retransmit). Flow Control dùng rwnd; Congestion Control dùng cwnd.",
    quiz: [
      { q: "Một Socket TCP ở phía máy chủ được phân kênh dựa trên bộ thông tin nào?", opts: ["Chỉ Port đích", "IP đích và Port đích", "IP nguồn, Port nguồn, IP đích, Port đích (bộ 4)", "Địa chỉ MAC nguồn và đích"], ans: 2, exp: "TCP là giao thức hướng kết nối nên mỗi Socket được định danh duy nhất bằng bộ 4 (Src IP, Src Port, Dst IP, Dst Port)." },
      { q: "Kích thước Header cố định của UDP là bao nhiêu byte?", opts: ["8 bytes", "20 bytes", "32 bytes", "64 bytes"], ans: 0, exp: "UDP chỉ có 4 trường (Src Port, Dst Port, Length, Checksum), mỗi trường 2 bytes = 8 bytes." },
      { q: "Trong cơ chế kiểm lỗi UDP Checksum, máy nhận cộng toàn bộ các từ dữ liệu với Checksum. Nếu không có lỗi, kết quả sẽ là?", opts: ["Toàn bit 0", "Toàn bit 1", "Bằng 0x00FF", "Bằng kích thước gói tin"], ans: 1, exp: "Vì Checksum là phần bù 1 (đảo bit) của tổng, nên cộng lại với tổng sẽ cho ra toàn bit 1 (1111...1111)." },
      { q: "Client gửi Segment TCP có Seq = 200 với phần dữ liệu dài 50 bytes. Số Ack mà Server trả về khi nhận đủ là?", opts: ["200", "201", "249", "250"], ans: 3, exp: "Segment chứa byte 200..249. Ack của TCP là số thứ tự byte tiếp theo mong đợi = 200 + 50 = 250." },
      { q: "Sự kiện nào kích hoạt cơ chế Truyền lại nhanh (Fast Retransmit) trong TCP?", opts: ["Nhận được 1 ACK trùng lặp", "Nhận được 3 ACK trùng lặp", "Nhận được gói FIN", "Cửa sổ rwnd tăng gấp đôi"], ans: 1, exp: "Khi nhận 3 duplicate ACKs (cộng thêm ACK gốc là 4), TCP đoán gói bị mất và truyền lại ngay không chờ timeout." },
      { q: "Trình tự đúng của quá trình bắt tay 3 bước TCP là gì?", opts: ["ACK → SYN → FIN", "SYN → SYN-ACK → ACK", "SYN → ACK → FIN", "FIN → ACK → SYN"], ans: 1, exp: "Client gửi SYN, Server phản hồi SYN-ACK, Client xác nhận lại bằng ACK để vào trạng thái ESTABLISHED." },
      { q: "Trong TCP, biến rwnd (Receive Window) dùng để phục vụ cơ chế nào?", opts: ["Kiểm soát tắc nghẽn (Congestion Control)", "Kiểm soát luồng (Flow Control)", "Mã hóa TLS", "Phân giải tên miền"], ans: 1, exp: "rwnd do máy nhận quảng bá cho biết còn bao nhiêu bộ đệm trống, giúp bảo vệ máy nhận khỏi bị tràn buffer." },
      { q: "Trong TCP Reno, khi xảy ra mất gói do TIMEOUT tại cwnd = 16 MSS, giá trị ssthresh và cwnd mới là?", opts: ["ssthresh = 8, cwnd = 1", "ssthresh = 8, cwnd = 8", "ssthresh = 16, cwnd = 1", "ssthresh = 4, cwnd = 4"], ans: 0, exp: "Khi Timeout (nghẽn nặng), cả TCP Tahoe và Reno đều đặt ssthresh = cwnd / 2 = 8 và reset cwnd = 1 MSS." }
    ]
  },
  {
    id: 4,
    code: "Chương 4",
    title: "Tầng Mạng, Địa chỉ IPv4, Subnetting & Định tuyến",
    duration: "110 phút · 4 bài",
    grad: "linear-gradient(135deg, #064e3b 0%, #059669 55%, #0d9488 100%)",
    practiceHref: "student-network-calculation.html?lab=ch4",
    practiceLabel: "Vào Lab Chương 4: Bảng tính Subnet 32-bit",
    analogy: "Chia subnet giống như quy hoạch một khu đất lớn (1 dải IP) thành nhiều lô nhỏ vừa đủ cho từng phòng ban (Kế toán 30 máy, Kỹ thuật 60 máy, đường nối Router 2 máy) để không lãng phí IP và thu nhỏ miền quảng bá.",
    objectives: [
      "Phân biệt hai mặt phẳng của tầng Mạng: Chuyển tiếp (Forwarding — Data Plane) và Định tuyến (Routing — Control Plane), quy tắc Longest Prefix Matching.",
      "Đọc hiểu cấu trúc Header IPv4 (20 bytes), TTL, Protocol và tính toán được bài toán phân mảnh IP (Fragmentation).",
      "Nắm vững IPv4 32-bit, phân lớp A/B/C, 3 dải Private IP (RFC 1918), CIDR, NAT và cơ bản về IPv6 (128-bit).",
      "Tính thành thạo Network ID, Broadcast, Subnet Mask, số host (2^h - 2) và chia mạng con biến đổi VLSM cho doanh nghiệp.",
      "So sánh được hai thuật toán định tuyến: Link-State (Dijkstra / OSPF) và Distance-Vector (Bellman-Ford / RIP)."
    ],
    lessons: [
      {
        id: "4.1",
        title: "Forwarding vs Routing, Header IPv4 & Phân mảnh",
        duration: "25 phút",
        html: `
          <p>Tầng Mạng (L3) chịu trách nhiệm đưa gói tin từ máy gửi tới máy nhận xuyên qua nhiều mạng khác nhau thông qua hai chức năng cốt lõi:</p>
          <ul>
            <li><strong>Chuyển tiếp (Forwarding — Data Plane):</strong> Hành động <em>cục bộ</em> bên trong mỗi Router: lấy gói tin từ cổng vào, tra <strong>bảng chuyển tiếp (Forwarding Table)</strong> và đẩy ra đúng cổng ra (thực hiện bằng phần cứng trong vài nano giây).</li>
            <li><strong>Định tuyến (Routing — Control Plane):</strong> Quá trình <em>toàn mạng</em> quyết định đường đi tối ưu từ nguồn tới đích (thực hiện bởi các giao thức OSPF, RIP, BGP trong vài mili giây/giây) để tạo ra bảng chuyển tiếp.</li>
          </ul>
          <p><strong>Quy tắc khớp tiền tố dài nhất (Longest Prefix Matching):</strong> Khi tra bảng định tuyến, nếu IP đích khớp đồng thời nhiều dòng (vd: vừa khớp <code>192.168.0.0/16</code> vừa khớp <code>192.168.10.0/24</code>), Router <strong>luôn chọn dòng có độ dài tiền tố (prefix) dài nhất</strong> (<code>/24</code>) vì nó cụ thể hơn. Dòng <code>0.0.0.0/0</code> là tuyến mặc định (<em>Default Route</em>) khi không khớp dòng nào.</p>
          <h4>4.1.1. Các trường quan trọng trong IPv4 Header (20 bytes)</h4>
          <ul>
            <li><strong>TTL (Time To Live — 8 bit):</strong> Giảm 1 sau mỗi Router để chống lặp vô hạn (Linux mặc định 64, Windows 128).</li>
            <li><strong>Upper-layer Protocol (8 bit):</strong> Chỉ rõ Payload bên trong là của giao thức nào (<code>1 = ICMP</code>, <code>6 = TCP</code>, <code>17 = UDP</code>).</li>
            <li><strong>Identification, Flags (DF, MF), Fragment Offset:</strong> Dùng cho <strong>phân mảnh IP (Fragmentation)</strong> khi gói tin lớn hơn kích thước khung tối đa <strong>MTU</strong> (Ethernet chuẩn: <code>MTU = 1.500 bytes</code>). Lưu ý: <em>Router phân mảnh, còn chỉ máy nhận cuối cùng mới lắp ghép lại!</em></li>
          </ul>
          <div class="callout-example">
            <strong>Ví dụ phân mảnh IPv4 (rất hay gặp trong đề thi):</strong>
            Một gói tin IPv4 có tổng kích thước <strong><code>4.000 bytes</code></strong> (Header 20B + Data 3.980B) đi qua liên kết có <strong><code>MTU = 1.500 bytes</code></strong>.
            <ul>
              <li>Mỗi mảnh chứa tối đa <code>1.500 - 20 = 1.480 bytes</code> dữ liệu (chia hết cho 8: <code>1.480 / 8 = 185</code>).</li>
              <li><strong>Mảnh 1:</strong> Length = 1.500 (Data 1.480B), <code>MF = 1</code>, <code>Offset = 0</code>.</li>
              <li><strong>Mảnh 2:</strong> Length = 1.500 (Data 1.480B), <code>MF = 1</code>, <code>Offset = 185</code>.</li>
              <li><strong>Mảnh 3:</strong> Length = 1.040 (Header 20B + Data còn lại 1.020B), <code>MF = 0</code> (mảnh cuối!), <code>Offset = 370</code>.</li>
            </ul>
          </div>
        `
      },
      {
        id: "4.2",
        title: "Địa chỉ IPv4 32-bit, Phân lớp, Private IP & NAT",
        duration: "25 phút",
        html: `
          <p>Mỗi địa chỉ IPv4 dài <strong>32 bit</strong>, chia thành 4 octet (mỗi octet 8 bit, giá trị thập phân <code>0–255</code>). Trong ký pháp <strong>CIDR</strong> (<em>Classless Inter-Domain Routing</em>) dạng <code>a.b.c.d/x</code>, <code>x</code> là số bit phần mạng (Network Prefix), còn <code>32 - x</code> là số bit phần máy trạm (Host).</p>
          <div class="lesson-diagram"><svg viewBox="0 0 720 120" style="width:100%;height:auto;display:block;">
            <text x="360" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Cấu trúc IPv4 32-bit — Ví dụ: 192.168.10.45 /26</text>
            <rect x="20" y="34" width="160" height="44" rx="6" fill="#eff6ff" stroke="#1d4ed8"/><text x="100" y="54" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">192</text><text x="100" y="70" text-anchor="middle" font-size="10" font-family="monospace" fill="#475569">11000000 (8 bit)</text>
            <rect x="192" y="34" width="160" height="44" rx="6" fill="#eff6ff" stroke="#1d4ed8"/><text x="272" y="54" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">168</text><text x="272" y="70" text-anchor="middle" font-size="10" font-family="monospace" fill="#475569">10101000 (8 bit)</text>
            <rect x="364" y="34" width="160" height="44" rx="6" fill="#eff6ff" stroke="#1d4ed8"/><text x="444" y="54" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">10</text><text x="444" y="70" text-anchor="middle" font-size="10" font-family="monospace" fill="#475569">00001010 (8 bit)</text>
            <rect x="536" y="34" width="44" height="44" rx="6" fill="#eff6ff" stroke="#1d4ed8"/><text x="558" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">00</text><text x="558" y="70" text-anchor="middle" font-size="9" fill="#1d4ed8">2 bit</text>
            <rect x="582" y="34" width="118" height="44" rx="6" fill="#ecfdf5" stroke="#047857"/><text x="641" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">101101</text><text x="641" y="70" text-anchor="middle" font-size="9" fill="#047857">6 bit Host</text>
            <text x="300" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">← 26 bit Network (Phần mạng cố định) →</text>
            <text x="641" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">6 bit Host</text>
          </svg></div>
          <div class="table-wrap mb-3"><table class="data-table">
            <thead><tr><th>Lớp</th><th>Octet đầu</th><th>Mask mặc định</th><th>Dải Private IP (RFC 1918)</th></tr></thead>
            <tbody>
              <tr><td class="fw-bold">Lớp A</td><td><code>1 – 126</code></td><td><code>/8</code> (255.0.0.0)</td><td><code>10.0.0.0 – 10.255.255.255</code> (<code>10.0.0.0/8</code>)</td></tr>
              <tr><td class="fw-bold">Lớp B</td><td><code>128 – 191</code></td><td><code>/16</code> (255.255.0.0)</td><td><code>172.16.0.0 – 172.31.255.255</code> (<code>172.16.0.0/12</code>)</td></tr>
              <tr><td class="fw-bold">Lớp C</td><td><code>192 – 223</code></td><td><code>/24</code> (255.255.255.0)</td><td><code>192.168.0.0 – 192.168.255.255</code> (<code>192.168.0.0/16</code>)</td></tr>
            </tbody>
          </table></div>
          <p><strong>Các địa chỉ đặc biệt:</strong> <code>127.0.0.0/8</code> (thường <code>127.0.0.1</code>) là địa chỉ <strong>Loopback</strong> để tự ping kiểm tra card mạng máy mình; <code>169.254.0.0/16</code> là APIPA khi không xin được IP từ DHCP; <code>255.255.255.255</code> là Limited Broadcast.</p>
          <p><strong>NAT (Network Address Translation):</strong> Vì IPv4 chỉ có <code>2^32 ≈ 4,3 tỷ</code> địa chỉ (đã cạn kiệt), Router gia đình dùng <strong>NAT</strong> để ánh xạ hàng chục thiết bị dùng Private IP (<code>192.168.1.x</code>) sang <strong>1 địa chỉ Public IP duy nhất</strong> ra Internet nhờ bảng dịch <code>(Private IP, Port) ↔ (Public IP, Port mới)</code>. Giải pháp lâu dài là <strong>IPv6</strong> dài <strong>128 bit</strong> với Header cố định <strong>40 bytes</strong> (không hỗ trợ phân mảnh tại Router, không có Checksum IP).</p>
        `
      },
      {
        id: "4.3",
        title: "Chia Subnet & Kỹ thuật VLSM (Giải mẫu từng bước)",
        duration: "35 phút",
        html: `
          <p>Chia mạng con (<strong>Subnetting</strong>) là kỹ thuật "mượn" <code>n</code> bit từ phần Host sang cho phần Network. Số mạng con tạo được là <code>2^n</code>; với <code>h</code> bit Host còn lại, số địa chỉ IP hợp lệ gán được cho máy tính trong mỗi mạng con là <strong><code>2^h - 2</code></strong> (trừ 1 địa chỉ <strong>Network ID</strong> đầu tiên và 1 địa chỉ <strong>Broadcast</strong> cuối cùng).</p>
          <div class="callout-example">
            <strong>Case Study 1 — Giải mẫu <code>192.168.10.45 /26</code> (Prompt 1):</strong>
            <ol>
              <li><strong>Số bit host:</strong> <code>h = 32 - 26 = 6</code> bit.</li>
              <li><strong>Subnet Mask:</strong> 26 bit 1 = 8 + 8 + 8 + 2. Mượn 2 bit ở octet cuối (<code>128 + 64 = 192</code>) → <code>255.255.255.192</code>.</li>
              <li><strong>Bước nhảy (Block size):</strong> <code>256 - 192 = 64</code> → 4 mạng con là: <code>.0–.63</code>, <code>.64–.127</code>, <code>.128–.191</code>, <code>.192–.255</code>.</li>
              <li><strong>Tìm khối chứa 45:</strong> 45 nằm trong <code>0..63</code> → <strong>Network ID = <code>192.168.10.0/26</code></strong>, <strong>Broadcast = <code>192.168.10.63</code></strong>.</li>
              <li><strong>Số host hợp lệ:</strong> <code>2^6 - 2 = 62</code> host (dải gán từ <code>192.168.10.1</code> đến <code>192.168.10.62</code>).</li>
            </ol>
          </div>
          <div class="callout-example">
            <strong>Case Study 2 — Chia subnet biến đổi VLSM cho công ty từ <code>192.168.10.0/24</code>:</strong>
            Yêu cầu: Phòng Kỹ thuật cần <strong>50 host</strong>, Phòng Kế toán cần <strong>20 host</strong>, Phòng Nhân sự cần <strong>10 host</strong>, đường nối 2 Router cần <strong>2 host</strong>. <em>Quy tắc vàng VLSM: luôn chia cho phòng có số host LỚN NHẤT trước!</em>
            <ul>
              <li><strong>Kỹ thuật (50 host):</strong> Cần <code>2^6 - 2 = 62 ≥ 50</code> → <code>/26</code> (bước nhảy 64) → <strong><code>192.168.10.0/26</code></strong> (<code>.1 – .62</code>, BC <code>.63</code>).</li>
              <li><strong>Kế toán (20 host):</strong> Cần <code>2^5 - 2 = 30 ≥ 20</code> → <code>/27</code> (bước nhảy 32) → <strong><code>192.168.10.64/27</code></strong> (<code>.65 – .94</code>, BC <code>.95</code>).</li>
              <li><strong>Nhân sự (10 host):</strong> Cần <code>2^4 - 2 = 14 ≥ 10</code> → <code>/28</code> (bước nhảy 16) → <strong><code>192.168.10.96/28</code></strong> (<code>.97 – .110</code>, BC <code>.111</code>).</li>
              <li><strong>Router–Router (2 host):</strong> Cần <code>2^2 - 2 = 2</code> → <code>/30</code> (bước nhảy 4) → <strong><code>192.168.10.112/30</code></strong> (<code>.113 – .114</code>, BC <code>.115</code>).</li>
            </ul>
          </div>
          <div class="table-wrap mb-3"><table class="data-table">
            <thead><tr><th>CIDR</th><th>Subnet Mask</th><th>Bit host (h)</th><th>Bước nhảy</th><th>Host hợp lệ (2^h - 2)</th></tr></thead>
            <tbody>
              <tr><td class="fw-bold">/24</td><td><code>255.255.255.0</code></td><td>8</td><td>256</td><td>254</td></tr>
              <tr><td class="fw-bold">/25</td><td><code>255.255.255.128</code></td><td>7</td><td>128</td><td>126</td></tr>
              <tr><td class="fw-bold">/26</td><td><code>255.255.255.192</code></td><td>6</td><td>64</td><td>62</td></tr>
              <tr><td class="fw-bold">/27</td><td><code>255.255.255.224</code></td><td>5</td><td>32</td><td>30</td></tr>
              <tr><td class="fw-bold">/28</td><td><code>255.255.255.240</code></td><td>4</td><td>16</td><td>14</td></tr>
              <tr><td class="fw-bold">/29</td><td><code>255.255.255.248</code></td><td>3</td><td>8</td><td>6</td></tr>
              <tr><td class="fw-bold">/30</td><td><code>255.255.255.252</code></td><td>2</td><td>4</td><td>2 (Router–Router)</td></tr>
            </tbody>
          </table></div>
        `
      },
      {
        id: "4.4",
        title: "Thuật toán Định tuyến: OSPF, RIP, BGP & ICMP",
        duration: "25 phút",
        html: `
          <p>Các thuật toán định tuyến giúp Router tìm đường đi ngắn nhất (chi phí thấp nhất) trong đồ thị mạng. Có hai nhóm chính trong nội bộ một Hệ tự trị (<strong>AS — Autonomous System</strong>):</p>
          <div class="table-wrap mb-3"><table class="data-table">
            <thead><tr><th>Tiêu chí</th><th>Link-State (LS) — OSPF</th><th>Distance-Vector (DV) — RIP</th></tr></thead>
            <tbody>
              <tr><td class="fw-bold">Thuật toán lõi</td><td><strong>Dijkstra</strong> (toàn cục — global).</td><td><strong>Bellman-Ford</strong> (phân tán — decentralized).</td></tr>
              <tr><td class="fw-bold">Thông tin trao đổi</td><td>Mọi Router phát quảng bá (flooding) trạng thái liên kết của mình cho <strong>toàn mạng</strong> → ai cũng có bản đồ đầy đủ.</td><td>Mỗi Router chỉ trao đổi bảng khoảng cách với các <strong>láng giềng kề trực tiếp</strong>.</td></tr>
              <tr><td class="fw-bold">Thước đo (Metric)</td><td>Trọng số (thường tỷ lệ nghịch băng thông).</td><td>Số chặng (hop count), RIP tối đa <strong>15 hop</strong> (16 = vô cực).</td></tr>
              <tr><td class="fw-bold">Tốc độ hội tụ</td><td>Nhanh, ít lặp.</td><td>Chậm hơn, có thể gặp lỗi <em>Count-to-Infinity</em> (đếm tới vô cực).</td></tr>
            </tbody>
          </table></div>
          <ul>
            <li><strong>BGP (Border Gateway Protocol):</strong> Giao thức định tuyến <em>liên miền</em> (giữa các AS/ISP khác nhau) — được ví như "chất keo gắn kết toàn bộ Internet", định tuyến dựa trên chính sách (policy) và thuộc tính <code>AS-PATH</code>, <code>NEXT-HOP</code>.</li>
            <li><strong>ICMP (Internet Control Message Protocol):</strong> Nằm ngay trên IP (Protocol = 1), dùng báo lỗi và chẩn đoán mạng. Công cụ <strong><code>ping</code></strong> gửi <code>ICMP Echo Request (Type 8)</code> và chờ <code>Echo Reply (Type 0)</code>; công cụ <strong><code>traceroute</code></strong> gửi các gói có <code>TTL = 1, 2, 3...</code> để thu về <code>ICMP Time Exceeded (Type 11)</code> từ từng Router trên đường đi.</li>
          </ul>
        `
      }
    ],
    lab: {
      title: "Lab 4: Thực hành chia Subnet 32-bit & Nộp bài tính toán",
      goal: "Sử dụng Bảng tính Subnet 32-bit để kiểm chứng 3 địa chỉ IP mẫu (quan sát bit Network/Host) và nộp hoàn chỉnh 1 bài tập tính toán Subnet.",
      steps: [
        "Bấm 'Vào Lab Chương 4' để mở Bảng tính Subnet 32-bit.",
        "Nhập 192.168.10.45 và kéo thanh CIDR sang /26, đối chiếu 32 ô bit nhị phân với lời giải mẫu Bài 4.3.",
        "Thử kiểm tra dải 172.16.45.130/25 và 10.0.0.5/30 để thấy rõ bước nhảy và số host hợp lệ.",
        "Điền đầy đủ form nộp bài tập ở bên dưới (Network ID, Broadcast, Số host, Subnet Mask) và bấm Nộp bài."
      ]
    },
    summary: "Ghi nhớ Chương 4: Bước nhảy = 256 - (octet mask khác 255). Host hợp lệ = 2^h - 2. VLSM luôn chia phòng lớn trước. Phân mảnh IP dùng bội số 8 bytes. OSPF dùng Dijkstra (LS), RIP dùng Bellman-Ford (DV), BGP nối các AS.",
    quiz: [
      { q: "Mạng con /27 có tối đa bao nhiêu địa chỉ IP gán được cho máy tính (host)?", opts: ["32", "30", "62", "14"], ans: 1, exp: "h = 32 - 27 = 5 bit host → 2^5 - 2 = 30 host hợp lệ." },
      { q: "Địa chỉ 172.16.45.130/25 thuộc mạng (Network ID) nào?", opts: ["172.16.45.0", "172.16.45.64", "172.16.45.128", "172.16.45.192"], ans: 2, exp: "/25 có bước nhảy 128 (0–127 và 128–255). Vì 130 ≥ 128 nên thuộc mạng 172.16.45.128/25." },
      { q: "Tiền tố CIDR nào tiết kiệm nhất cho đường nối điểm–điểm giữa 2 Router?", opts: ["/24", "/28", "/29", "/30"], ans: 3, exp: "/30 cho đúng 2^2 - 2 = 2 host hợp lệ, vừa khớp 2 cổng của 2 Router." },
      { q: "Địa chỉ Broadcast của mạng con 192.168.10.64/26 là gì?", opts: ["192.168.10.63", "192.168.10.127", "192.168.10.128", "192.168.10.255"], ans: 1, exp: "/26 có bước nhảy 64. Khối bắt đầu từ 64 sẽ kéo dài tới 64 + 64 - 1 = 127." },
      { q: "Khi tra bảng định tuyến, IP đích khớp cả /16 và /24. Router chọn tuyến nào?", opts: ["Tuyến /16", "Tuyến /24 (Longest Prefix Matching)", "Gửi ra cả hai cổng", "Hủy gói tin"], ans: 1, exp: "Router luôn áp dụng quy tắc Longest Prefix Matching — chọn dòng có tiền tố dài nhất (/24)." },
      { q: "Dải địa chỉ nào sau đây thuộc nhóm Private IP (RFC 1918)?", opts: ["172.32.0.1", "192.169.1.1", "172.20.15.4", "11.0.0.1"], ans: 2, exp: "Private IP lớp B là 172.16.0.0 – 172.31.255.255, nên 172.20.15.4 hợp lệ." },
      { q: "Gói IPv4 dài 3.000 bytes (Header 20B) đi qua liên kết MTU = 1.500 bytes sẽ bị chia thành bao nhiêu mảnh?", opts: ["2 mảnh", "3 mảnh", "4 mảnh", "Không bị chia"], ans: 1, exp: "Dữ liệu gốc = 2.980B. Mỗi mảnh chở tối đa 1.480B → 1.480 + 1.480 = 2.960B, còn dư 20B nên cần mảnh thứ 3!" },
      { q: "Giao thức định tuyến OSPF sử dụng thuật toán nào để tìm đường đi ngắn nhất?", opts: ["Bellman-Ford", "Dijkstra (Link-State)", "Diffie-Hellman", "CSMA/CD"], ans: 1, exp: "OSPF là giao thức trạng thái liên kết (Link-State), chạy thuật toán Dijkstra trên đồ thị toàn AS." }
    ]
  }
);
