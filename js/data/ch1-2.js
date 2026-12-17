window.NETWIZ_CHAPTERS = window.NETWIZ_CHAPTERS || [];

window.NETWIZ_CHAPTERS.push(
  {
    id: 1,
    code: "Chương 1",
    title: "Tổng quan Mạng máy tính & Mô hình OSI / TCP-IP",
    duration: "90 phút · 4 bài",
    grad: "linear-gradient(135deg, #312e81 0%, #4f46e5 55%, #2563eb 100%)",
    practiceHref: "student-packet-sim.html?lab=ch1",
    practiceLabel: "Vào Lab Chương 1: Thực hành Gói tin",
    analogy: "Gửi dữ liệu qua mạng máy tính giống như gửi một bức thư bảo đảm quốc tế lồng nhiều lớp phong bì: tầng Ứng dụng viết nội dung lá thư (Data), tầng Giao vận bỏ vào phong bì ghi tên phòng ban nhận (Port), tầng Mạng bọc thêm phong bì ghi địa chỉ nhà người nhận ở tỉnh khác (IP), và tầng Liên kết dữ liệu bọc lớp ngoài cùng ghi địa chỉ bưu cục trung chuyển kế tiếp (MAC).",
    objectives: [
      "Trình bày được cấu trúc tổng thể của Internet: biên mạng (edge), lõi mạng (core) và mạng truy nhập (access network).",
      "Phân biệt chính xác chuyển mạch gói (Packet Switching) với chuyển mạch kênh (Circuit Switching), giải thích cơ chế Lưu và Chuyển tiếp (Store-and-Forward).",
      "Tính được 4 thành phần trễ mạng (d_proc, d_queue, d_trans, d_prop), tổng trễ nút và thông lượng nút cổ chai (bottleneck).",
      "Đối chiếu đầy đủ mô hình 7 tầng OSI và 5 tầng TCP/IP cùng tên đơn vị dữ liệu PDU (Data, Segment, Packet, Frame, Bits).",
      "Mô tả được quá trình Đóng gói (Encapsulation) và Mở gói (Decapsulation), nắm vững quy tắc IP (End-to-End) vs MAC (Hop-by-Hop) khi qua Router."
    ],
    lessons: [
      {
        id: "1.1",
        title: "Biên mạng, Lõi mạng & Chuyển mạch gói",
        duration: "20 phút",
        html: `
          <p>Theo giáo trình chuẩn <em>Computer Networking: A Top-Down Approach</em> (Kurose &amp; Ross), Internet có thể được nhìn nhận dưới hai góc độ: <strong>cơ sở hạ tầng kết nối</strong> (hàng tỷ thiết bị đầu cuối, liên kết truyền thông và bộ chuyển mạch gói) và <strong>hạ tầng cung cấp dịch vụ</strong> cho các ứng dụng phân tán (Web, Email, Video Streaming, Game trực tuyến).</p>
          <h4>1.1.1. Ba thành phần cấu trúc của Internet</h4>
          <ul>
            <li><strong>Biên mạng (Network Edge):</strong> Gồm toàn bộ hệ thống đầu cuối (<em>end systems / hosts</em>) chạy ứng dụng mạng, chia thành hai nhóm: <strong>Client</strong> (laptop, điện thoại, PC) và <strong>Server</strong> (thường đặt trong trung tâm dữ liệu — Data Center).</li>
            <li><strong>Mạng truy nhập (Access Network):</strong> Là đường dây vật lý hoặc sóng vô tuyến nối thiết bị đầu cuối vào <em>Router biên đầu tiên (edge router)</em>. Ví dụ phổ biến: cáp quang FTTH (PON), cáp đồng trục HFC, Ethernet LAN (100 Mbps – 10 Gbps) trong trường đại học/doanh nghiệp, Wi-Fi (IEEE 802.11) và mạng di động 4G/5G.</li>
            <li><strong>Lõi mạng (Network Core):</strong> Là mạng lưới chằng chịt các <strong>Router</strong> và đường trục cáp quang tốc độ cực cao nối các nhà cung cấp dịch vụ ISP (Tier-1, Tier-2, ISP truy nhập) lại với nhau.</li>
          </ul>
          <h4>1.1.2. Chuyển mạch gói vs Chuyển mạch kênh</h4>
          <p>Trong lõi mạng, có hai phương thức truyền dữ liệu cơ bản qua mạng lưới liên kết:</p>
          <div class="table-wrap mb-3"><table class="data-table">
            <thead><tr><th>Tiêu chí</th><th>Chuyển mạch kênh (Circuit Switching)</th><th>Chuyển mạch gói (Packet Switching)</th></tr></thead>
            <tbody>
              <tr><td class="fw-bold">Dành riêng tài nguyên</td><td>Có — dành riêng một kênh/băng thông cố định suốt cuộc gọi (vd: điện thoại PSTN truyền thống).</td><td>Không — tài nguyên đường truyền được chia sẻ động theo nhu cầu giữa mọi người dùng.</td></tr>
              <tr><td class="fw-bold">Kỹ thuật ghép kênh</td><td>FDM (chia theo tần số) hoặc TDM (chia theo khe thời gian).</td><td>Ghép kênh thống kê (Statistical Multiplexing).</td></tr>
              <tr><td class="fw-bold">Hiệu suất với dữ liệu bùng nổ</td><td>Thấp — khi người dùng im lặng, băng thông dành riêng bị bỏ phí.</td><td>Rất cao — phục vụ được nhiều người dùng hơn nhiều so với đường truyền cố định.</td></tr>
              <tr><td class="fw-bold">Nhược điểm chính</td><td>Phải thiết lập kết nối trước khi truyền; giới hạn cứng số người dùng đồng thời.</td><td>Có thể xảy ra <strong>trễ hàng đợi (queuing delay)</strong> và <strong>mất gói (packet loss)</strong> khi tắc nghẽn.</td></tr>
            </tbody>
          </table></div>
          <div class="callout-example">
            <strong>Ví dụ tính toán (đề thi kinh điển Kurose &amp; Ross):</strong>
            Một đường truyền dung lượng <code>1 Mbps</code>. Mỗi người dùng cần <code>100 kbps</code> khi hoạt động (<em>active</em>), nhưng chỉ hoạt động <strong>10% thời gian</strong>.
            <ul>
              <li>Với <strong>chuyển mạch kênh</strong>: tối đa chỉ phục vụ được <code>1.000 / 100 = 10</code> người dùng đồng thời.</li>
              <li>Với <strong>chuyển mạch gói</strong>: nếu có <code>35</code> người dùng cùng chia sẻ, xác suất có từ 11 người trở lên cùng hoạt động một lúc chỉ khoảng <strong>0,0004 (0,04%)</strong>. Chuyển mạch gói phục vụ gấp hơn 3 lần số người dùng với chất lượng gần như tương đương!</li>
            </ul>
          </div>
          <h4>1.1.3. Cơ chế Lưu và Chuyển tiếp (Store-and-Forward)</h4>
          <p>Hầu hết các bộ chuyển mạch gói (Router, Switch) dùng cơ chế <strong>Store-and-Forward</strong>: bộ chuyển mạch phải <em>nhận trọn vẹn toàn bộ</em> các bit của một gói tin (kích thước <code>L</code> bit) vào bộ đệm trước khi bắt đầu phát bit đầu tiên của gói tin đó ra đường truyền kế tiếp (tốc độ <code>R</code> bps).</p>
          <div class="callout-formula">
            <strong>Công thức thời gian truyền một gói qua N chặng (bỏ qua trễ lan truyền):</strong>
            <div class="mono mt-1">d_end-to-end = N × (L / R)</div>
            <p class="text-sm text-muted mt-1" style="margin-bottom:0;">Với 1 Router ở giữa (tức <code>N = 2</code> liên kết), gói tin dài <code>L = 7,5 Mb</code>, tốc độ mỗi liên kết <code>R = 1,5 Mbps</code>: thời gian là <code>2 × (7,5 / 1,5) = 10 giây</code>. Nếu truyền <code>P</code> gói liên tiếp (pipelining): <code>T = (N + P - 1) × (L / R)</code>.</p>
          </div>
        `
      },
      {
        id: "1.2",
        title: "4 loại Trễ mạng, Mất gói & Thông lượng",
        duration: "25 phút",
        html: `
          <p>Khi một gói tin đi từ máy gửi (host A) sang máy nhận (host B) qua một chuỗi Router, tại mỗi nút mạng nó phải chịu <strong>4 loại trễ</strong>. Tổng của 4 thành phần này gọi là <strong>tổng trễ nút (Total Nodal Delay)</strong>:</p>
          <div class="callout-formula">
            <strong>Công thức tổng trễ tại một nút mạng:</strong>
            <div class="mono mt-1">d_nodal = d_proc + d_queue + d_trans + d_prop</div>
          </div>
          <div class="lesson-diagram"><svg viewBox="0 0 720 150" style="width:100%;height:auto;display:block;">
            <rect x="20" y="38" width="145" height="68" rx="8" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.5"/>
            <text x="92" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#4f46e5">1. d_proc</text>
            <text x="92" y="82" text-anchor="middle" font-size="10" fill="#475569">Xử lý tại nút</text>
            <text x="92" y="96" text-anchor="middle" font-size="9" font-family="monospace" fill="#64748b">~micro giây</text>
            <rect x="195" y="38" width="145" height="68" rx="8" fill="#fffbeb" stroke="#b45309" stroke-width="1.5"/>
            <text x="267" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">2. d_queue</text>
            <text x="267" y="82" text-anchor="middle" font-size="10" fill="#475569">Chờ trong hàng đợi</text>
            <text x="267" y="96" text-anchor="middle" font-size="9" font-family="monospace" fill="#64748b">phụ thuộc tải (La/R)</text>
            <rect x="370" y="38" width="145" height="68" rx="8" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.5"/>
            <text x="442" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">3. d_trans</text>
            <text x="442" y="82" text-anchor="middle" font-size="10" fill="#475569">Đẩy bit lên cáp</text>
            <text x="442" y="96" text-anchor="middle" font-size="9" font-family="monospace" fill="#64748b">= L / R</text>
            <rect x="545" y="38" width="155" height="68" rx="8" fill="#ecfdf5" stroke="#047857" stroke-width="1.5"/>
            <text x="622" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">4. d_prop</text>
            <text x="622" y="82" text-anchor="middle" font-size="10" fill="#475569">Lan truyền vật lý</text>
            <text x="622" y="96" text-anchor="middle" font-size="9" font-family="monospace" fill="#64748b">= d / s</text>
            <path d="M167 72 L192 72 M342 72 L367 72 M517 72 L542 72" stroke="#64748b" stroke-width="2"/>
            <text x="360" y="132" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">Bên trong Router (d_proc + d_queue) → Ra khỏi card mạng (d_trans) → Bay trên dây cáp (d_prop)</text>
          </svg></div>
          <ol>
            <li><strong>Trễ xử lý (<code>d_proc</code>):</strong> Thời gian Router kiểm tra lỗi bit, đọc Header IP đích và tra bảng định tuyến để quyết định cổng ra. Thường rất nhỏ (vài micro giây đến dưới 1 ms).</li>
            <li><strong>Trễ hàng đợi (<code>d_queue</code>):</strong> Thời gian gói tin đứng chờ trong bộ đệm (buffer) trước khi được phát ra đường truyền. Đây là thành phần <em>khó dự đoán nhất</em>, phụ thuộc vào <strong>cường độ lưu lượng (Traffic Intensity) <code>I = (L × a) / R</code></strong> (trong đó <code>a</code> là tốc độ gói đến trung bình, gói/giây). Nếu <code>La/R &gt; 1</code>, hàng đợi tăng vô hạn và gây <strong>mất gói (Packet Loss)</strong> do tràn bộ đệm (<em>tail drop</em>).</li>
            <li><strong>Trễ truyền (<code>d_trans = L / R</code>):</strong> Thời gian để đẩy toàn bộ <code>L</code> bit của gói tin lên đường truyền tốc độ <code>R</code> bps. <em>Không phụ thuộc vào khoảng cách giữa hai Router!</em></li>
            <li><strong>Trễ lan truyền (<code>d_prop = d / s</code>):</strong> Thời gian để 1 bit đi từ đầu này sang đầu kia của đường truyền dài <code>d</code> (mét) với vận tốc lan truyền <code>s</code> (thường <code>2 × 10^8 m/s</code> trên cáp đồng/quang, tối đa <code>3 × 10^8 m/s</code> trong chân không). <em>Không phụ thuộc vào kích thước gói tin hay băng thông R!</em></li>
          </ol>
          <div class="callout-exam">
            <strong>Lưu ý hay nhầm khi thi (<code>d_trans</code> vs <code>d_prop</code>):</strong>
            Hãy tưởng tượng một đoàn 10 chiếc xe đi qua trạm thu phí vào đường cao tốc dài 100 km. Thời gian cả 10 xe đi qua barie trạm thu phí là <code>d_trans</code> (tăng số xe hoặc giảm tốc độ barie → tăng <code>d_trans</code>). Thời gian 1 chiếc xe chạy hết 100 km cao tốc với tốc độ 100 km/h là <code>d_prop</code> (chỉ phụ thuộc chiều dài đường và tốc độ xe!).
          </div>
          <h4>1.2.1. Thông lượng (Throughput) và Nút cổ chai</h4>
          <p><strong>Thông lượng</strong> là tốc độ truyền bit thực tế (bps) mà máy nhận nhận được từ máy gửi. Nếu đường truyền từ Server tới Client đi qua 2 liên kết nối tiếp có tốc độ <code>R_s</code> và <code>R_c</code> (không có lưu lượng khác cạnh tranh), thì thông lượng đầu cuối bị giới hạn bởi liên kết chậm nhất — gọi là <strong>liên kết nút cổ chai (bottleneck link)</strong>:</p>
          <div class="callout-formula">
            <div class="mono">Throughput = min(R_s, R_c)</div>
            <p class="text-sm text-muted mt-1" style="margin-bottom:0;">Tổng quát nếu có <code>M</code> kết nối cùng chia sẻ một đường trục chung tốc độ <code>R</code> ở giữa: <code>Throughput = min(R_s, R_c, R / M)</code>.</p>
          </div>
          <div class="callout-example">
            <strong>Bài tập ví dụ giải mẫu:</strong>
            Tính thời gian gửi 1 gói tin <code>L = 1.500 bytes</code> từ Hà Nội vào TP.HCM (<code>d = 1.200 km</code>) qua đường cáp quang <code>R = 10 Mbps</code>, vận tốc <code>s = 2 × 10^8 m/s</code> (bỏ qua <code>d_proc</code>, <code>d_queue</code>).
            <ul>
              <li>Đổi đơn vị: <code>L = 1.500 × 8 = 12.000 bits</code>; <code>R = 10^7 bps</code>; <code>d = 1,2 × 10^6 m</code>.</li>
              <li><code>d_trans = 12.000 / 10^7 = 0,0012 s = 1,2 ms</code>.</li>
              <li><code>d_prop = (1,2 × 10^6) / (2 × 10^8) = 0,006 s = 6,0 ms</code>.</li>
              <li>Tổng trễ 1 chiều = <code>1,2 + 6,0 = 7,2 ms</code> (khứ hồi <code>RTT ≈ 14,4 ms</code>).</li>
            </ul>
          </div>
        `
      },
      {
        id: "1.3",
        title: "Kiến trúc phân tầng: Mô hình OSI vs TCP/IP",
        duration: "25 phút",
        html: `
          <p>Truyền một trang web từ máy chủ ở nước ngoài về điện thoại của bạn đòi hỏi giải quyết hàng chục bài toán kỹ thuật khác nhau: điều chế sóng Wi-Fi, kiểm soát lỗi bit, tìm đường qua hàng chục Router, đảm bảo gói tin không bị mất, mã hóa bảo mật và hiển thị HTML. Nếu gộp tất cả vào một khối phần mềm duy nhất, hệ thống sẽ không thể bảo trì.</p>
          <p>Do đó, mạng máy tính áp dụng <strong>kiến trúc phân tầng (Layered Architecture)</strong>: mỗi tầng thực hiện một nhiệm vụ rõ ràng bằng cách sử dụng dịch vụ của tầng ngay bên dưới và cung cấp dịch vụ cho tầng ngay bên trên. Nhờ <em>tính mô-đun</em>, khi bạn nâng cấp cáp đồng Cat5e lên cáp quang ở Tầng 1, trình duyệt web ở Tầng 7 vẫn hoạt động bình thường không cần sửa một dòng code nào.</p>
          <div class="lesson-diagram"><svg viewBox="0 0 720 228" style="width:100%;height:auto;display:block;">
            <text x="150" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Mô hình OSI (7 tầng — ISO)</text>
            <text x="530" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Mô hình TCP/IP (5 tầng — Thực tế)</text>
            <rect x="40" y="34" width="220" height="24" rx="5" fill="#f5f3ff" stroke="#6d28d9"/><text x="150" y="50" text-anchor="middle" font-size="11" fill="#6d28d9">7. Application (Ứng dụng)</text>
            <rect x="40" y="61" width="220" height="24" rx="5" fill="#f5f3ff" stroke="#6d28d9"/><text x="150" y="77" text-anchor="middle" font-size="11" fill="#6d28d9">6. Presentation (Trình diễn)</text>
            <rect x="40" y="88" width="220" height="24" rx="5" fill="#f5f3ff" stroke="#6d28d9"/><text x="150" y="104" text-anchor="middle" font-size="11" fill="#6d28d9">5. Session (Phiên)</text>
            <rect x="40" y="115" width="220" height="24" rx="5" fill="#eff6ff" stroke="#1d4ed8"/><text x="150" y="131" text-anchor="middle" font-size="11" fill="#1d4ed8">4. Transport (Giao vận)</text>
            <rect x="40" y="142" width="220" height="24" rx="5" fill="#ecfdf5" stroke="#047857"/><text x="150" y="158" text-anchor="middle" font-size="11" fill="#047857">3. Network (Mạng)</text>
            <rect x="40" y="169" width="220" height="24" rx="5" fill="#fffbeb" stroke="#b45309"/><text x="150" y="185" text-anchor="middle" font-size="11" fill="#b45309">2. Data Link (Liên kết dữ liệu)</text>
            <rect x="40" y="196" width="220" height="24" rx="5" fill="#fef2f2" stroke="#b91c1c"/><text x="150" y="212" text-anchor="middle" font-size="11" fill="#b91c1c">1. Physical (Vật lý)</text>
            <rect x="370" y="34" width="315" height="78" rx="6" fill="#f5f3ff" stroke="#6d28d9" stroke-width="1.5"/><text x="527" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#6d28d9">Application (HTTP, HTTPS, DNS, FTP, SMTP)</text><text x="527" y="88" text-anchor="middle" font-size="11" fill="#475569">PDU: Data (Message)</text>
            <rect x="370" y="115" width="315" height="24" rx="5" fill="#eff6ff" stroke="#1d4ed8"/><text x="527" y="131" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">Transport (TCP / UDP) — Segment</text>
            <rect x="370" y="142" width="315" height="24" rx="5" fill="#ecfdf5" stroke="#047857"/><text x="527" y="158" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">Network (IPv4 / IPv6 / ICMP) — Packet</text>
            <rect x="370" y="169" width="315" height="24" rx="5" fill="#fffbeb" stroke="#b45309"/><text x="527" y="185" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">Data Link (Ethernet / Wi-Fi / ARP) — Frame</text>
            <rect x="370" y="196" width="315" height="24" rx="5" fill="#fef2f2" stroke="#b91c1c"/><text x="527" y="212" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">Physical (Cáp đồng, Quang, Sóng) — Bits</text>
            <path d="M268 73 L362 73 M268 127 L362 127 M268 154 L362 154 M268 181 L362 181 M268 208 L362 208" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>
          </svg></div>
          <h4>1.3.1. Vai trò chi tiết 5 tầng TCP/IP (và 2 tầng bổ sung của OSI)</h4>
          <div class="table-wrap mb-3"><table class="data-table">
            <thead><tr><th>Tầng</th><th>Đơn vị PDU</th><th>Địa chỉ / Định danh</th><th>Chức năng cốt lõi</th><th>Thiết bị tiêu biểu</th></tr></thead>
            <tbody>
              <tr><td class="fw-bold">Application (L7)</td><td>Data / Message</td><td>Tên miền, URL, Email</td><td>Cung cấp giao diện &amp; giao thức cho ứng dụng mạng.</td><td>PC, Server, Smartphone</td></tr>
              <tr><td class="fw-bold">Presentation (L6 OSI)</td><td>Data</td><td>MIME / Cipher</td><td>Định dạng dữ liệu, nén (gzip), mã hóa/giải mã (TLS/SSL).</td><td>Hệ điều hành / App</td></tr>
              <tr><td class="fw-bold">Session (L5 OSI)</td><td>Data</td><td>Session ID</td><td>Thiết lập, duy trì, đồng bộ hóa và khôi phục phiên làm việc.</td><td>Hệ điều hành / App</td></tr>
              <tr><td class="fw-bold">Transport (L4)</td><td>Segment / Datagram</td><td>Port (0–65535)</td><td>Truyền dữ liệu giữa hai <em>tiến trình</em> (process-to-process).</td><td>Stack TCP/UDP trong OS</td></tr>
              <tr><td class="fw-bold">Network (L3)</td><td>Packet / Datagram</td><td>IPv4 (32b) / IPv6 (128b)</td><td>Định tuyến (routing) và chuyển tiếp (forwarding) từ host này sang host khác.</td><td>Router, L3 Switch</td></tr>
              <tr><td class="fw-bold">Data Link (L2)</td><td>Frame</td><td>MAC (48-bit hex)</td><td>Truyền khung giữa hai nút kề nhau trên cùng một liên kết vật lý.</td><td>Switch, NIC, Access Point</td></tr>
              <tr><td class="fw-bold">Physical (L1)</td><td>Bits (0/1)</td><td>Xung điện / Sóng</td><td>Biểu diễn và phát từng bit lên môi trường truyền dẫn.</td><td>Hub, Repeater, Cáp Cat6</td></tr>
            </tbody>
          </table></div>
          <div class="callout-exam">
            <strong>Lưu ý về thiết bị trung gian:</strong>
            Không phải thiết bị nào cũng có đủ 5 tầng! <strong>Switch</strong> chỉ cài đặt <strong>2 tầng (L1, L2)</strong> nên nó không có địa chỉ IP (để chuyển gói) và không hiểu cổng TCP/UDP. <strong>Router</strong> chỉ cài đặt <strong>3 tầng (L1, L2, L3)</strong> — nó không quan tâm nội dung trang web là gì. Chỉ có <strong>Host đầu cuối (PC, Server)</strong> mới cài đủ 5 tầng.
          </div>
        `
      },
      {
        id: "1.4",
        title: "Đóng gói (Encapsulation) & Quy tắc IP vs MAC",
        duration: "20 phút",
        html: `
          <p><strong>Đóng gói (Encapsulation)</strong> là quá trình dữ liệu đi từ tầng cao xuống tầng thấp tại máy gửi, mỗi tầng bọc thêm một phần tiêu đề (<strong>Header</strong>) chứa thông tin điều khiển của riêng mình — riêng tầng Liên kết dữ liệu (L2) gắn thêm mã kiểm lỗi <strong>FCS (Trailer)</strong> ở cuối khung.</p>
          <p>Ngược lại, tại máy nhận, quá trình <strong>Mở gói (Decapsulation)</strong> diễn ra từ tầng thấp lên tầng cao (L1 → L7): mỗi tầng kiểm tra Header của nó, thực hiện xử lý tương ứng rồi bóc bỏ trước khi chuyển phần dữ liệu (<em>Payload</em>) lên tầng trên.</p>
          <ol>
            <li><strong>Tại L7 (Application):</strong> Trình duyệt trên PC-01 tạo thông điệp <code>M = GET /index.html HTTP/1.1</code>.</li>
            <li><strong>Tại L4 (Transport):</strong> Gắn <code>H_t</code> (Src Port: <code>51422</code>, Dst Port: <code>80</code>) → <code>Segment = [H_t | M]</code>.</li>
            <li><strong>Tại L3 (Network):</strong> Gắn <code>H_n</code> (Src IP: <code>192.168.1.10</code>, Dst IP: <code>10.0.0.100</code>, <code>TTL = 64</code>) → <code>Packet = [H_n | H_t | M]</code>.</li>
            <li><strong>Tại L2 (Data Link):</strong> Gắn <code>H_l</code> (Src MAC: PC-01, Dst MAC: cổng <code>Gi0/0</code> của Router R1) + <code>FCS</code> → <code>Frame = [H_l | H_n | H_t | M | FCS]</code>.</li>
            <li><strong>Tại L1 (Physical):</strong> Chuyển toàn bộ Frame thành chuỗi bit <code>0/1</code> đẩy ra cáp tới Switch SW-1.</li>
          </ol>
          <h4>1.4.1. Quy tắc vàng khi gói tin đi qua Router</h4>
          <p>Đây là câu hỏi trọng tâm xuất hiện ở hầu hết các đề thi Mạng máy tính. Giả sử PC-01 (<code>192.168.1.10</code>, MAC <code>AA:01</code>) gửi gói tin qua Switch SW-1, Router R1 (<code>Gi0/0: 192.168.1.1 / BB:01</code>, <code>Gi0/1: 10.0.0.1 / CC:01</code>) tới WEB-SRV (<code>10.0.0.100</code>, MAC <code>DD:01</code>):</p>
          <div class="table-wrap mb-3"><table class="data-table">
            <thead><tr><th>Chặng truyền</th><th>Src IP → Dst IP</th><th>Src MAC → Dst MAC</th><th>TTL</th></tr></thead>
            <tbody>
              <tr><td class="fw-bold">PC-01 → SW-1 → R1</td><td><code>192.168.1.10 → 10.0.0.100</code></td><td><code>AA:01 → BB:01</code> (MAC R1!)</td><td><code>64</code></td></tr>
              <tr><td class="fw-bold">R1 → SW-2 → WEB-SRV</td><td><code>192.168.1.10 → 10.0.0.100</code> (GIỮ NGUYÊN)</td><td><code>CC:01 → DD:01</code> (ĐỔI MỚI)</td><td><code>63</code> (GIẢM 1)</td></tr>
            </tbody>
          </table></div>
          <div class="callout-exam">
            <strong>Mẹo ghi nhớ 3 câu cho bài thi:</strong>
            <ul>
              <li><strong>IP là End-to-End:</strong> Giữ nguyên từ PC-01 tới WEB-SRV (trừ khi đi qua thiết bị NAT).</li>
              <li><strong>MAC là Hop-by-Hop:</strong> Đổi mới tại mỗi chặng đi qua Router. <em>Chú ý:</em> Khi PC-01 gửi ra mạng khác, <strong>Dst MAC KHÔNG PHẢI</strong> MAC của WEB-SRV mà là MAC của <strong>Default Gateway (Router R1)</strong>!</li>
              <li><strong>TTL giảm 1</strong> sau mỗi Router; nếu <code>TTL = 0</code>, Router hủy gói tin và gửi ngược thông báo lỗi <code>ICMP Time Exceeded</code> để tránh lặp vô hạn.</li>
            </ul>
          </div>
        `
      }
    ],
    lab: {
      title: "Lab 1: Tự tay đóng gói & theo dõi gói tin qua Router",
      goal: "Hoàn thành 6 chặng kiểm tra tương tác trong chế độ Thực hành của Mô phỏng Gói tin để chứng minh bạn hiểu rõ quá trình đóng gói L7→L1, quy tắc IP/MAC qua Router R1 và mở gói L1→L7.",
      steps: [
        "Bấm nút 'Vào Lab Chương 1' bên dưới để mở thẳng student-packet-sim.html ở chế độ Thực hành có kiểm tra.",
        "Tự bấm nút 'Tiếp' qua các bước đóng gói tại PC-01 (B1–B5) và trả lời đúng câu hỏi chặng về PDU.",
        "Quan sát tại Switch SW-1 (B6–B7): xác nhận Switch chỉ đọc tầng L2 (MAC Table), không thay đổi IP hay MAC.",
        "Quan sát tại Router R1 (B8–B9): kiểm tra TTL giảm từ 64 xuống 63, IP giữ nguyên còn MAC nguồn/đích đổi mới hoàn toàn.",
        "Hoàn thành mở gói tại WEB-SRV (B10–B14) để đạt điểm 6/6 chặng và bấm 'Lưu' phiên thực hành."
      ]
    },
    summary: "Ghi nhớ cốt lõi Chương 1: d_nodal = d_proc + d_queue + L/R + d/s. Throughput = min(R_s, R_c). PDU: Data → Segment → Packet → Frame → Bits. Qua Router: IP giữ nguyên, MAC đổi mới, TTL giảm 1.",
    quiz: [
      { q: "Đơn vị dữ liệu (PDU) tại tầng Network (L3) là gì?", opts: ["Frame", "Segment", "Packet", "Bits"], ans: 2, exp: "Tầng Network (L3) gắn IP Header tạo thành Packet (Datagram); Frame thuộc L2, Segment thuộc L4 và Bits thuộc L1." },
      { q: "Đường truyền 1 Mbps, mỗi người dùng cần 200 kbps khi hoạt động. Chuyển mạch kênh phục vụ tối đa bao nhiêu người cùng lúc?", opts: ["2 người", "5 người", "10 người", "Không giới hạn"], ans: 1, exp: "Chuyển mạch kênh dành riêng băng thông cố định cho từng người: 1.000 kbps / 200 kbps = 5 người tối đa." },
      { q: "Gói tin dài L = 1.000 bytes được phát lên đường truyền R = 8 Mbps. Trễ truyền (d_trans) bằng bao nhiêu?", opts: ["0,125 ms", "1 ms", "8 ms", "125 ms"], ans: 1, exp: "Đổi L = 1.000 × 8 = 8.000 bits. d_trans = L / R = 8.000 / 8.000.000 = 0,001 s = 1 ms." },
      { q: "Thành phần trễ nào CHỈ phụ thuộc vào chiều dài dây cáp (d) và vận tốc lan truyền tín hiệu (s)?", opts: ["d_proc (xử lý)", "d_queue (hàng đợi)", "d_trans (truyền)", "d_prop (lan truyền)"], ans: 3, exp: "d_prop = d / s không phụ thuộc kích thước gói tin L hay băng thông đường truyền R." },
      { q: "Server nối đường truyền 10 Mbps, Client nối đường truyền 4 Mbps qua 1 Router (không có lưu lượng khác). Thông lượng tối đa là?", opts: ["4 Mbps", "7 Mbps", "10 Mbps", "14 Mbps"], ans: 0, exp: "Thông lượng bị giới hạn bởi liên kết nút cổ chai: min(10 Mbps, 4 Mbps) = 4 Mbps." },
      { q: "Trong mô hình TCP/IP (5 tầng), hai tầng Presentation (L6) và Session (L5) của OSI được gộp vào tầng nào?", opts: ["Transport", "Application", "Network", "Data Link"], ans: 1, exp: "Mô hình TCP/IP gộp cả 3 tầng trên cùng của OSI (5, 6, 7) vào duy nhất tầng Application." },
      { q: "Khi PC-01 (192.168.1.10) gửi gói tin tới WEB-SRV (10.0.0.100) qua Router R1, địa chỉ MAC đích trong khung rời khỏi PC-01 là của ai?", opts: ["MAC của WEB-SRV", "MAC của Switch SW-1", "MAC cổng Default Gateway trên Router R1", "Địa chỉ broadcast FF:FF:FF:FF:FF:FF"], ans: 2, exp: "Vì WEB-SRV khác mạng LAN, PC-01 phải gửi khung Ethernet tới Default Gateway (Router R1) để nhờ định tuyến." },
      { q: "Khi gói tin đi qua một Router, giá trị TTL trong IPv4 Header thay đổi như thế nào?", opts: ["Tăng thêm 1", "Giữ nguyên", "Giảm đi 1", "Đặt lại về 64"], ans: 2, exp: "Mỗi Router giảm TTL đi 1; nếu TTL về 0, gói tin bị loại bỏ để ngăn chặn vòng lặp định tuyến vô hạn." }
    ]
  },
  {
    id: 2,
    code: "Chương 2",
    title: "Tầng Ứng dụng & Giao thức Cổng (Port)",
    duration: "85 phút · 4 bài",
    grad: "linear-gradient(135deg, #78350f 0%, #b45309 50%, #4338ca 100%)",
    practiceHref: "student-protocol-flashcards.html?lab=ch2",
    practiceLabel: "Vào Lab Chương 2: Thẻ Giao thức & Đố nhanh",
    analogy: "Nếu địa chỉ IP giống như địa chỉ số nhà của một tòa chung cư lớn, thì số hiệu cổng (Port) chính là số phòng cụ thể để người giao hàng biết phải gõ cửa Web Server (phòng 80/443), Mail Server (phòng 25) hay DNS Server (phòng 53).",
    objectives: [
      "So sánh được kiến trúc ứng dụng Client–Server và Peer-to-Peer (P2P) cùng bài toán thời gian phân phối tệp.",
      "Hiểu khái niệm Socket = IP : Port và phân loại chính xác 3 dải số hiệu cổng (Well-Known, Registered, Ephemeral).",
      "Phân tích được cơ chế hoạt động của HTTP/HTTPS: non-persistent vs persistent, cấu trúc Request/Response, mã trạng thái và Cookie.",
      "Trình bày được hệ thống phân giải tên miền DNS: phân cấp máy chủ, truy vấn đệ quy vs lặp và các loại bản ghi (A, NS, CNAME, MX).",
      "Nắm vững số cổng và vai trò của các giao thức chuẩn: FTP, SMTP, POP3/IMAP, SSH, DHCP (DORA) và SNMP."
    ],
    lessons: [
      {
        id: "2.1",
        title: "Kiến trúc Ứng dụng, Socket & 3 dải số cổng",
        duration: "20 phút",
        html: `
          <p>Tầng Ứng dụng (L7) là nơi lập trình viên viết các ứng dụng mạng thực sự. Điểm đặc biệt là mã nguồn ứng dụng <strong>chỉ chạy trên các hệ thống đầu cuối (end systems)</strong> — bạn không bao giờ phải cài code trình duyệt hay Web Server lên Router hay Switch.</p>
          <h4>2.1.1. Kiến trúc Client–Server vs Peer-to-Peer (P2P)</h4>
          <div class="table-wrap mb-3"><table class="data-table">
            <thead><tr><th>Tiêu chí</th><th>Client–Server</th><th>Peer-to-Peer (P2P)</th></tr></thead>
            <tbody>
              <tr><td class="fw-bold">Máy chủ trung tâm</td><td>Có máy chủ luôn bật (always-on), địa chỉ IP cố định; thường dùng Data Center để mở rộng.</td><td>Không cần (hoặc rất ít) máy chủ luôn bật; các máy ngang hàng (peer) giao tiếp trực tiếp.</td></tr>
              <tr><td class="fw-bold">Khả năng tự mở rộng</td><td>Kém — thêm nhiều Client thì tải đổ dồn lên băng thông upload của Server.</td><td><strong>Tự mở rộng (Self-scalability)</strong> — mỗi peer mới vừa tải về vừa góp băng thông upload cho mạng.</td></tr>
              <tr><td class="fw-bold">Quản lý &amp; Bảo mật</td><td>Dễ quản lý, kiểm soát truy cập tập trung (Web, Banking, Email).</td><td>Khó quản lý vì peer thường xuyên bật/tắt, đổi IP (BitTorrent, IPFS).</td></tr>
            </tbody>
          </table></div>
          <h4>2.1.2. Tiến trình, Socket và 3 dải số cổng (Port)</h4>
          <p>Hai chương trình giao tiếp qua mạng thực chất là hai <strong>tiến trình (process)</strong> trao đổi thông điệp thông qua một "cánh cửa" phần mềm gọi là <strong>Socket</strong>. Để định danh duy nhất một tiến trình nhận trên Internet cần cặp <strong><code>IP : Port</code></strong>:</p>
          <ul>
            <li><strong>Địa chỉ IP (32-bit):</strong> Định danh <em>máy chủ (host)</em> đang chạy ứng dụng.</li>
            <li><strong>Số hiệu cổng Port (16-bit, từ 0 đến 65535):</strong> Định danh <em>tiến trình cụ thể</em> bên trong máy chủ đó.</li>
          </ul>
          <div class="table-wrap mb-3"><table class="data-table">
            <thead><tr><th>Nhóm cổng</th><th>Dải số</th><th>Mục đích sử dụng</th><th>Ví dụ tiêu biểu</th></tr></thead>
            <tbody>
              <tr><td class="fw-bold">Well-Known Ports</td><td><code>0 – 1023</code></td><td>Dành cho các giao thức hệ thống chuẩn quốc tế do IANA cấp phát.</td><td>HTTP (80), HTTPS (443), DNS (53), SSH (22), FTP (21)</td></tr>
              <tr><td class="fw-bold">Registered Ports</td><td><code>1024 – 49151</code></td><td>Đăng ký cho các ứng dụng người dùng, CSDL, dịch vụ doanh nghiệp.</td><td>MySQL (3306), PostgreSQL (5432), RDP (3389), HTTP phụ (8080)</td></tr>
              <tr><td class="fw-bold">Dynamic / Ephemeral</td><td><code>49152 – 65535</code></td><td>Cổng nguồn tạm thời do hệ điều hành tự cấp ngẫu nhiên cho phía Client.</td><td>Cổng nguồn trình duyệt vd: <code>51422</code></td></tr>
            </tbody>
          </table></div>
        `
      },
      {
        id: "2.2",
        title: "Web & Giao thức HTTP / HTTPS",
        duration: "25 phút",
        html: `
          <p><strong>HTTP (HyperText Transfer Protocol)</strong> chạy trên giao thức giao vận <strong>TCP cổng 80</strong> (bản bảo mật <strong>HTTPS</strong> chạy trên <strong>TCP cổng 443</strong> thông qua lớp mã hóa TLS). HTTP là giao thức <strong>không trạng thái (stateless)</strong> — máy chủ không lưu giữ lịch sử các yêu cầu trước đó của Client.</p>
          <h4>2.2.1. HTTP Không bền vững vs Bền vững</h4>
          <p>Giả sử một trang web gồm 1 tệp HTML gốc và <strong>10 ảnh JPEG</strong> nằm trên cùng một máy chủ. Thời gian khứ hồi là <code>RTT</code> (bỏ qua thời gian truyền file):</p>
          <ul>
            <li><strong>Non-persistent HTTP (HTTP/1.0):</strong> Mỗi đối tượng mở 1 kết nối TCP riêng (tốn <code>1 RTT</code> bắt tay TCP + <code>1 RTT</code> gửi/nhận = <code>2 RTT</code> mỗi đối tượng). Tổng cộng 11 đối tượng (tuần tự) tốn <strong><code>22 RTT</code></strong>!</li>
            <li><strong>Persistent HTTP (HTTP/1.1 mặc định):</strong> Giữ nguyên 1 kết nối TCP duy nhất để truyền nhiều đối tượng liên tiếp. Chỉ tốn <code>1 RTT</code> bắt tay TCP ban đầu + <code>1 RTT</code> tải HTML + (<code>1 RTT</code> với pipelining hoặc <code>10 RTT</code> tuần tự) → tiết kiệm gần một nửa thời gian!</li>
          </ul>
          <div class="callout-example">
            <strong>Cấu trúc 1 bản tin HTTP Request &amp; Response thực tế:</strong>
            <div class="mono text-sm mt-1" style="background:var(--surface-subtle);padding:10px;border-radius:8px;white-space:pre-line;">GET /index.html HTTP/1.1
Host: netwiz.edu.vn
User-Agent: Chrome/128.0
Connection: keep-alive</div>
            <div class="mono text-sm mt-2" style="background:var(--surface-subtle);padding:10px;border-radius:8px;white-space:pre-line;">HTTP/1.1 200 OK
Content-Type: text/html; charset=UTF-8
Content-Length: 4218
Set-Cookie: session_id=9f8a2c</div>
          </div>
          <h4>2.2.2. Các nhóm mã trạng thái HTTP &amp; Cookie</h4>
          <ul>
            <li><strong><code>200 OK</code>:</strong> Yêu cầu thành công, dữ liệu nằm trong phần thân (body).</li>
            <li><strong><code>301 Moved Permanently</code>:</strong> Đối tượng đã chuyển sang URL mới (ghi trong header <code>Location:</code>).</li>
            <li><strong><code>304 Not Modified</code>:</strong> Dữ liệu trong bộ nhớ đệm (Web Cache) vẫn còn mới, không cần gửi lại.</li>
            <li><strong><code>400 Bad Request</code>:</strong> Yêu cầu sai cú pháp. <strong><code>403 Forbidden</code>:</strong> Không đủ quyền truy cập. <strong><code>404 Not Found</code>:</strong> Không tìm thấy tài nguyên.</li>
            <li><strong><code>500 Internal Server Error</code> / <code>503 Service Unavailable</code>:</strong> Lỗi từ phía máy chủ.</li>
          </ul>
          <p>Vì HTTP không trạng thái, các trang web thương mại điện tử dùng <strong>Cookie</strong> (4 thành phần: header <code>Set-Cookie</code> trong response, header <code>Cookie</code> trong request, tệp cookie lưu trên trình duyệt và bảng CSDL ở backend) để duy trì đăng nhập và giỏ hàng.</p>
        `
      },
      {
        id: "2.3",
        title: "Hệ thống phân giải tên miền DNS",
        duration: "20 phút",
        html: `
          <p>Con người dễ nhớ tên miền <code>netwiz.edu.vn</code>, trong khi Router chỉ định tuyến được bằng địa chỉ IP như <code>10.0.0.100</code>. <strong>DNS (Domain Name System)</strong> là cơ sở dữ liệu phân tán theo cấu trúc hình cây phân cấp, chạy chủ yếu trên <strong>UDP cổng 53</strong> (chuyển sang TCP cổng 53 khi bản tin &gt; 512 bytes hoặc đồng bộ vùng zone transfer).</p>
          <div class="lesson-diagram"><svg viewBox="0 0 720 155" style="width:100%;height:auto;display:block;">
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
          </svg></div>
          <h4>2.3.1. 3 cấp máy chủ DNS &amp; Truy vấn Đệ quy vs Lặp</h4>
          <ul>
            <li><strong>Root DNS Server:</strong> Tầng cao nhất (13 cụm gốc toàn cầu), trả về địa chỉ của TLD Server.</li>
            <li><strong>TLD (Top-Level Domain) Server:</strong> Quản lý các đuôi như <code>.com</code>, <code>.org</code>, <code>.edu</code>, <code>.vn</code>.</li>
            <li><strong>Authoritative DNS Server:</strong> Máy chủ tên miền chính thức của tổ chức (vd: đại học, công ty), giữ bản ghi IP thật của máy chủ.</li>
          </ul>
          <p>Trong thực tế: bước từ <em>PC → Local DNS Server</em> thường dùng <strong>truy vấn đệ quy (recursive)</strong> (PC ngồi chờ kết quả cuối); còn bước từ <em>Local DNS → Root → TLD → Authoritative</em> dùng <strong>truy vấn lặp (iterative)</strong> để tránh quá tải cho máy chủ gốc. Mọi kết quả đều được lưu đệm (<em>DNS Caching</em>) theo thời gian sống <code>TTL</code>.</p>
          <h4>2.3.2. 4 loại bản ghi tài nguyên DNS (Resource Records) cần thuộc</h4>
          <div class="table-wrap mb-3"><table class="data-table">
            <thead><tr><th>Loại (Type)</th><th>Ý nghĩa</th><th>Ví dụ</th></tr></thead>
            <tbody>
              <tr><td class="fw-bold mono">A</td><td>Ánh xạ tên miền → địa chỉ IPv4 (<code>AAAA</code> cho IPv6).</td><td><code>netwiz.edu.vn → 10.0.0.100</code></td></tr>
              <tr><td class="fw-bold mono">NS</td><td>Chỉ định máy chủ Authoritative DNS quản lý miền đó.</td><td><code>edu.vn → dns.vnnic.vn</code></td></tr>
              <tr><td class="fw-bold mono">CNAME</td><td>Tên bí danh (alias) trỏ sang tên miền chuẩn (canonical name).</td><td><code>www.netwiz.edu.vn → netwiz.edu.vn</code></td></tr>
              <tr><td class="fw-bold mono">MX</td><td>Chỉ định tên miền máy chủ nhận thư điện tử (Mail Server).</td><td><code>netwiz.edu.vn → mail.netwiz.edu.vn</code></td></tr>
            </tbody>
          </table></div>
        `
      },
      {
        id: "2.4",
        title: "Email, FTP, SSH, DHCP & Bảng tra cổng chuẩn",
        duration: "20 phút",
        html: `
          <p>Bên cạnh Web và DNS, sinh viên Mạng máy tính cần nắm chắc các giao thức hạ tầng quan trọng sau:</p>
          <ul>
            <li><strong>FTP (File Transfer Protocol):</strong> Dùng <strong>2 kết nối TCP song song</strong>: cổng <strong>21 (Control)</strong> để gửi lệnh đăng nhập/thư mục (<em>out-of-band</em>) và cổng <strong>20 (Data)</strong> để truyền nội dung tệp.</li>
            <li><strong>Thư điện tử (Email):</strong> Dùng <strong>SMTP (TCP 25 / 587)</strong> để <em>đẩy (push)</em> thư từ người gửi lên Mail Server và giữa các Mail Server với nhau. Để <em>kéo (pull)</em> thư về máy người nhận, dùng <strong>POP3 (110)</strong> hoặc <strong>IMAP (143)</strong> (IMAP giữ thư trên server và đồng bộ nhiều thiết bị).</li>
            <li><strong>SSH vs Telnet:</strong> Cả hai đều điều khiển thiết bị mạng từ xa qua dòng lệnh, nhưng <strong>Telnet (TCP 23)</strong> truyền mật khẩu dạng rõ (plaintext, nguy hiểm), còn <strong>SSH (TCP 22)</strong> mã hóa toàn bộ phiên làm việc.</li>
            <li><strong>DHCP (UDP 67/68):</strong> Tự động cấp 4 thông số mạng (IP, Subnet Mask, Default Gateway, DNS Server) theo quy trình 4 bước <strong>DORA</strong>: <code>Discover</code> → <code>Offer</code> → <code>Request</code> → <code>ACK</code>.</li>
          </ul>
          <div class="table-wrap mb-3"><table class="data-table">
            <thead><tr><th>Giao thức</th><th>Số cổng</th><th>Giao vận</th><th>Mô tả ngắn</th></tr></thead>
            <tbody>
              <tr><td class="fw-bold">HTTP / HTTPS</td><td><code>80 / 443</code></td><td>TCP</td><td>Truyền tải trang web (443 mã hóa TLS)</td></tr>
              <tr><td class="fw-bold">DNS</td><td><code>53</code></td><td>UDP / TCP</td><td>Phân giải tên miền ↔ địa chỉ IP</td></tr>
              <tr><td class="fw-bold">FTP</td><td><code>21 / 20</code></td><td>TCP</td><td>Truyền tập tin (21 điều khiển, 20 dữ liệu)</td></tr>
              <tr><td class="fw-bold">SSH / Telnet</td><td><code>22 / 23</code></td><td>TCP</td><td>Quản trị từ xa (SSH có mã hóa, Telnet không)</td></tr>
              <tr><td class="fw-bold">SMTP</td><td><code>25 / 587</code></td><td>TCP</td><td>Gửi thư điện tử (push protocol)</td></tr>
              <tr><td class="fw-bold">POP3 / IMAP</td><td><code>110 / 143</code></td><td>TCP</td><td>Nhận thư điện tử về máy khách</td></tr>
              <tr><td class="fw-bold">DHCP</td><td><code>67 / 68</code></td><td>UDP</td><td>Cấp phát IP tự động (67 Server, 68 Client)</td></tr>
              <tr><td class="fw-bold">SNMP</td><td><code>161 / 162</code></td><td>UDP</td><td>Giám sát &amp; cảnh báo thiết bị mạng</td></tr>
            </tbody>
          </table></div>
        `
      }
    ],
    lab: {
      title: "Lab 2: Luyện phản xạ nhận diện Giao thức & Số cổng",
      goal: "Ôn luyện bộ 8+ thẻ Flashcard giao thức chuẩn (lọc theo TCP/UDP) và đạt tối thiểu 4/5 điểm trong minigame đố nhanh số cổng.",
      steps: [
        "Bấm nút 'Vào Lab Chương 2' để mở trang Thẻ Giao thức & Đố nhanh.",
        "Lọc riêng nhóm giao thức TCP và lật từng thẻ để nhớ rõ cổng: HTTP (80), HTTPS (443), FTP (21/20), SSH (22), SMTP (25).",
        "Lọc riêng nhóm giao thức UDP: DNS (53), DHCP (67/68), SNMP (161/162).",
        "Bấm bắt đầu Minigame đố nhanh 5 câu và hoàn thành với điểm số từ 4/5 trở lên."
      ]
    },
    summary: "Ghi nhớ: Socket = IP:Port. HTTP là stateless (dùng Cookie giữ trạng thái). DNS dùng UDP 53 (đệ quy tới Local DNS, lặp tới Root/TLD/Auth). FTP tách kênh 21 (Ctrl) & 20 (Data). DHCP dùng chu trình DORA (UDP 67/68).",
    quiz: [
      { q: "Trước khi tải trang https://netwiz.edu.vn, máy tính dùng giao thức nào để tìm địa chỉ IP của tên miền?", opts: ["DHCP (67/UDP)", "DNS (53/UDP)", "FTP (21/TCP)", "SMTP (25/TCP)"], ans: 1, exp: "DNS (Domain Name System) chạy ở cổng 53/UDP chịu trách nhiệm dịch tên miền sang địa chỉ IP." },
      { q: "Cổng nguồn 51422 của trình duyệt thuộc nhóm cổng nào?", opts: ["Well-Known (0–1023)", "Registered (1024–49151)", "Ephemeral / Dynamic (49152–65535)", "System Port"], ans: 2, exp: "51422 nằm trong dải 49152–65535, là cổng tạm được hệ điều hành cấp cho phía máy khách." },
      { q: "Một trang web gồm 1 HTML + 5 ảnh. Dùng HTTP/1.0 (non-persistent, tuần tự, bỏ qua thời gian truyền file) tốn bao nhiêu RTT?", opts: ["6 RTT", "7 RTT", "12 RTT", "10 RTT"], ans: 2, exp: "Mỗi đối tượng cần 1 RTT bắt tay TCP + 1 RTT tải = 2 RTT. Tổng 6 đối tượng × 2 RTT = 12 RTT." },
      { q: "Mã trạng thái HTTP 304 Not Modified có ý nghĩa gì?", opts: ["Không tìm thấy trang", "Lỗi máy chủ nội bộ", "Dữ liệu trong cache trình duyệt vẫn còn mới", "Trang đã chuyển sang tên miền khác"], ans: 2, exp: "Khi Client gửi yêu cầu GET có điều kiện (If-Modified-Since) và file chưa đổi, Server trả 304 để tiết kiệm băng thông." },
      { q: "Loại bản ghi DNS nào dùng để chỉ định máy chủ nhận Email của một tên miền?", opts: ["A", "CNAME", "NS", "MX"], ans: 3, exp: "MX (Mail Exchanger) trỏ tên miền sang tên máy chủ xử lý thư điện tử." },
      { q: "Giao thức FTP sử dụng cặp cổng nào cho kênh điều khiển (Control) và kênh dữ liệu (Data)?", opts: ["80 và 443", "21 và 20", "25 và 110", "67 và 68"], ans: 1, exp: "FTP là giao thức out-of-band: cổng 21 gửi lệnh điều khiển, cổng 20 truyền dữ liệu tệp." },
      { q: "Giao thức nào dùng để GỬI (đẩy) email từ máy khách lên Mail Server?", opts: ["POP3", "IMAP", "SMTP", "SNMP"], ans: 2, exp: "SMTP (cổng 25/587) là giao thức đẩy thư; POP3 (110) và IMAP (143) dùng để nhận thư về." },
      { q: "Thứ tự đúng của 4 bản tin trong quy trình cấp phát IP tự động DHCP (DORA) là?", opts: ["Discover → Offer → Request → ACK", "Discover → Request → Offer → ACK", "Offer → Discover → ACK → Request", "Request → ACK → Discover → Offer"], ans: 0, exp: "Client phát Discover (broadcast), Server trả Offer, Client chọn bằng Request, Server xác nhận ACK." }
    ]
  }
);
