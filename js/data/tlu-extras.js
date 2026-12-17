(function () {
  const list = window.NETWIZ_CHAPTERS || [];
  const byId = Object.fromEntries(list.map((c) => [c.id, c]));

  if (byId[1]) {
    byId[1].duration = "120 phút · 5 bài (Chuẩn slide TLU)";
    byId[1].lessons.push({
      id: "1.5",
      title: "Mạng truy cập, Lịch sử Internet & Bài tập TLU",
      duration: "30 phút",
      html: `
        <p>Phần mở rộng tổng hợp chi tiết từ bộ slide <strong>Chương 1 — Mạng máy tính (Khoa CNTT, ĐH Thủy Lợi)</strong> gồm phân loại mạng, các công nghệ mạng truy cập, dịch vụ mạng, lịch sử Internet và <strong>5 bài tập áp dụng có lời giải</strong>.</p>
        <h4>1.5.1. Kiến trúc mạng, 6 dạng Topo &amp; Phân loại mạng</h4>
        <ul>
          <li><strong>6 dạng hình trạng (Topology):</strong> Trục (<em>Bus</em>), Vòng (<em>Ring</em>), Sao (<em>Star</em>), Sao mở rộng (<em>Extended Star</em>), Phân cấp (<em>Hierarchical</em>) và Lưới (<em>Mesh</em>).</li>
          <li><strong>Phân loại theo 4 tiêu chí:</strong> (1) <em>Phạm vi địa lý:</em> LAN (cục bộ), MAN (đô thị), WAN (diện rộng), GAN (toàn cầu); (2) <em>Chuyển mạch:</em> chuyển mạch kênh vs chuyển mạch gói; (3) <em>Topo:</em> Bus, Star, Ring...; (4) <em>Kiến trúc ứng dụng:</em> ngang hàng (P2P) vs khách–chủ (Client–Server).</li>
          <li><strong>Các dịch vụ mạng tiêu biểu:</strong> Chia sẻ tài nguyên (<em>File/Print Services</em>), Dịch vụ Internet (<em>WWW, FTP, Email, IRC</em>), Dịch vụ quản lý (<em>DHCP, DNS, RAS / Telnet</em>).</li>
        </ul>
        <h4>1.5.2. Các công nghệ mạng truy cập (Access Networks)</h4>
        <div class="table-wrap mb-3"><table class="data-table">
          <thead><tr><th>Công nghệ</th><th>Môi trường &amp; Thiết bị</th><th>Đặc điểm tốc độ / Phạm vi</th></tr></thead>
          <tbody>
            <tr><td class="fw-bold">DSL</td><td>Đường dây điện thoại, bộ tách Splitter, <code>DSLAM</code></td><td>Đường lên &lt; 2,5 Mbps; đường xuống &lt; 24 Mbps (dành riêng)</td></tr>
            <tr><td class="fw-bold">Cable (HFC)</td><td>Cáp quang + cáp đồng trục, <code>CMTS</code></td><td>Chia sẻ băng thông chung giữa các hộ gia đình</td></tr>
            <tr><td class="fw-bold">FTTH</td><td>Cáp quang tới tận nhà (<code>ONT</code> ↔ Splitter ↔ <code>OLT</code>)</td><td>Tốc độ cao, suy hao cực thấp</td></tr>
            <tr><td class="fw-bold">Ethernet / Wi-Fi</td><td>Cáp xoắn đôi / sóng IEEE 802.11 qua Access Point</td><td>LAN 100 Mbps – 10 Gbps; Wi-Fi phạm vi vài chục mét</td></tr>
            <tr><td class="fw-bold">3G / LTE (4G)</td><td>Mạng điện thoại tế bào qua Base Station</td><td>Phạm vi vài chục km; 3G &gt; 1 Mbps, LTE &gt; 10 Mbps</td></tr>
          </tbody>
        </table></div>
        <h4>1.5.3. Tóm tắt Lịch sử Internet (Slide 94–98)</h4>
        <ul>
          <li><strong>1961–1972:</strong> Kleinrock (1961) chứng minh lý thuyết chuyển mạch gói; Baran (1964); nút ARPAnet đầu tiên hoạt động (1969); 1972 ra mắt NCP và email đầu tiên (15 nút).</li>
          <li><strong>1972–1980:</strong> ALOHAnet (1970); Cerf &amp; Kahn (1974) đề xuất kiến trúc liên mạng; Ethernet của Xerox PARC (1976).</li>
          <li><strong>1980–1990:</strong> SMTP (1982); triển khai chính thức <strong>TCP/IP &amp; DNS (1983)</strong>; FTP (1985); kiểm soát tắc nghẽn TCP (1988); đạt 100.000 nút.</li>
          <li><strong>1990–2000s &amp; Nay:</strong> Tim Berners-Lee tạo HTML/HTTP/WWW; trình duyệt Mosaic (1994); bùng nổ P2P, mạng xã hội, smartphone và điện toán đám mây (Cloud Computing).</li>
        </ul>
        <h4>1.5.4. Bài tập cuối Chương 1 (Slide 101–105 TLU)</h4>
        <div class="tlu-ex">
          <strong>Bài 1 (Slide 101):</strong> Hai nút A và B cách nhau <code>m</code> mét, tốc độ lan truyền <code>s = 2,5 × 10^8 m/s</code>, tốc độ truyền <code>R = 56 kbps</code>, gói tin <code>L = 120 bit</code>. Tìm khoảng cách <code>m</code> để <code>d_prop = d_trans</code>.
          <details><summary>Xem lời giải chi tiết</summary><div class="tlu-sol">
            Ta có <code>d_prop = m / s</code> và <code>d_trans = L / R = 120 / 56.000 ≈ 0,002143 s</code>.<br/>
            Để <code>d_prop = d_trans</code> ⇒ <code>m = (L / R) × s = (120 / 56.000) × 2,5 × 10^8 ≈ <strong>535.714 m ≈ 535,7 km</strong></code>.<br/>
            <em>Lưu ý:</em> Tại <code>t = d_trans</code>, bit cuối cùng vừa rời nút A. Nếu <code>d_prop &gt; d_trans</code>, bit đầu tiên vẫn đang trên đường truyền; nếu <code>d_prop &lt; d_trans</code>, bit đầu tiên đã tới nút B.
          </div></details>
        </div>
        <div class="tlu-ex">
          <strong>Bài 2 (Slide 102):</strong> Gói tin <code>L = 1.000 byte</code> đi từ A tới B qua 1 switch (2 liên kết). Biết <code>s = 2,5 × 10^8 m/s</code>, <code>R_1 = R_2 = 1 Mbps</code>, <code>d_proc = 2 ms</code>, <code>d_1 = 6.000 km</code>, <code>d_2 = 3.000 km</code>, bỏ qua <code>d_queue</code>. Tính <code>d_end-to-end</code>.
          <details><summary>Xem lời giải chi tiết</summary><div class="tlu-sol">
            <code>L = 1.000 × 8 = 8.000 bit</code> ⇒ <code>d_trans1 = d_trans2 = 8.000 / 10^6 = 8 ms</code>.<br/>
            <code>d_prop1 = 6×10^6 / (2,5×10^8) = 24 ms</code>; <code>d_prop2 = 3×10^6 / (2,5×10^8) = 12 ms</code>.<br/>
            Tổng <code>d_end-to-end = 8 + 24 + 2 + 8 + 12 = <strong>54 ms</strong></code>.
          </div></details>
        </div>
        <div class="tlu-ex">
          <strong>Bài 3 (Slide 103):</strong> Gói tin đến một packet switch khi 1 gói đang truyền được một nửa và 4 gói khác đang đợi. Kích thước mỗi gói <code>L = 1.250 byte</code>, tốc độ <code>R = 1 Mbps</code>. Tính trễ hàng đợi <code>d_queue</code> và công thức tổng quát (khi đã truyền <code>x</code> bit và có <code>n</code> gói đợi).
          <details><summary>Xem lời giải chi tiết</summary><div class="tlu-sol">
            <code>L = 1.250 × 8 = 10.000 bit</code> ⇒ <code>L / R = 10 ms</code>.<br/>
            Cần đợi <code>0,5 + 4 = 4,5</code> gói ⇒ <code>d_queue = 4,5 × 10 ms = <strong>45 ms</strong></code>.<br/>
            Tổng quát: <code><strong>d_queue = n × (L / R) + (L - x) / R</strong></code>.
          </div></details>
        </div>
        <div class="tlu-ex">
          <strong>Bài 5 (Slide 105):</strong> A gửi file <code>4 Mb</code> tới B qua 3 liên kết: <code>R_1 = 500 kbps</code>, <code>R_2 = 2 Mbps</code>, <code>R_3 = 1 Mbps</code>. Tính thông lượng và thời gian truyền file. Nếu <code>R_2</code> giảm còn <code>100 kbps</code> thì sao?
          <details><summary>Xem lời giải chi tiết</summary><div class="tlu-sol">
            (a) Thông lượng <code>= min(500 kbps, 2 Mbps, 1 Mbps) = <strong>500 kbps</strong></code>.<br/>
            (b) Thời gian <code>≈ 4.000.000 / 500.000 = <strong>8 giây</strong></code>.<br/>
            (c) Nếu <code>R_2 = 100 kbps</code> ⇒ Thông lượng = <strong>100 kbps</strong>, thời gian <code>≈ <strong>40 giây</strong></code>.
          </div></details>
        </div>
      `
    });
  }

  if (byId[2]) {
    byId[2].duration = "115 phút · 5 bài (Chuẩn slide TLU)";
    byId[2].lessons.push({
      id: "2.5",
      title: "Web Cache, Lệnh FTP & Bài tập Wireshark HTTP",
      duration: "30 phút",
      html: `
        <p>Bổ sung kiến thức chuyên sâu từ bộ slide <strong>Chương 2 — Tầng ứng dụng (ĐH Thủy Lợi)</strong> gồm mô hình lai, bộ đệm Web (Proxy), câu lệnh FTP và 2 bài tập phân tích bản tin HTTP bằng Wireshark.</p>
        <h4>2.5.1. Mô hình lai &amp; Bộ đệm Web (Proxy Server)</h4>
        <ul>
          <li><strong>Kiến trúc lai (Hybrid — vd Skype):</strong> Dùng máy chủ trung tâm để quản lý đăng nhập, tìm kiếm; sau khi kết nối, hai máy khách truyền thoại/video trực tiếp P2P.</li>
          <li><strong>Ứng dụng nhạy cảm băng thông vs Elastic:</strong> VoIP/Video cần thông lượng tối thiểu cố định (<em>bandwidth-sensitive</em>); Web/Email/FTP linh hoạt dùng nhiều hay ít tùy băng thông hiện có (<em>elastic</em>).</li>
          <li><strong>Bộ đệm Web (Proxy Server — Slide 37–38):</strong> Lưu bản sao các đối tượng web được yêu cầu gần đây. Khi trình duyệt hỏi: <strong>Hit</strong> → Proxy trả ngay; <strong>Miss</strong> → Proxy hỏi Server gốc, lưu lại rồi trả trình duyệt. <em>Lợi ích:</em> giảm lưu lượng đường ra Internet và giảm thời gian đáp ứng.</li>
        </ul>
        <h4>2.5.2. Bản tin, mã phản hồi FTP &amp; Ví dụ DNS 8 bước</h4>
        <ul>
          <li><strong>Lệnh FTP (cổng 21 — RFC 959, có duy trì trạng thái):</strong> <code>USER username</code>, <code>PASS password</code>, <code>LIST</code> (liệt kê file qua kết nối dữ liệu), <code>RETR filename</code> (tải file), <code>STOR filename</code> (đưa file lên).</li>
          <li><strong>Mã phản hồi FTP:</strong> <code>331</code> (Username OK, password required), <code>125</code> (Data connection already open), <code>425</code> (Can't open data connection), <code>452</code> (Error writing file).</li>
          <li><strong>Wireshark thực hành (Slide 36):</strong> Mở Wireshark → <em>Capture → Start</em> → vào <code>www.tlu.edu.vn</code> → dừng → lọc <code>http.host == "tlu.edu.vn"</code>.</li>
          <li><strong>SMTP (RFC 2821):</strong> Dùng kết nối bền vững, mã hóa <strong>ASCII 7-bit</strong>, kết thúc bản tin bằng chuỗi <code>CRLF.CRLF</code>. Kịch bản Alice → Bob gồm 6 bước: UA Alice → hàng đợi Mail Server Alice → mở TCP cổng 25 → đẩy SMTP sang Mail Server Bob → lưu mailbox Bob → Bob dùng UA (POP3/IMAP/HTTP) đọc.</li>
          <li><strong>DNS Caching (Slide 56):</strong> Các DNS server thường lưu đệm bản ghi trong khoảng <strong>2 ngày</strong> (tùy TTL) để giảm tải truy vấn.</li>
        </ul>
        <h4>2.5.3. Bài tập phân tích Wireshark HTTP (Slide 60–61 TLU)</h4>
        <div class="tlu-ex">
          <strong>Bài 2.1 (Slide 60):</strong> Cho bản tin HTTP GET:<br/>
          <code class="text-sm">GET /cs453/index.html HTTP/1.1 | Host: gaia.cs.umass.edu | Connection: keep-alive</code><br/>
          a) URL được yêu cầu? b) Phiên bản HTTP? c) Kiểu kết nối? d) Xác định IP của nút mạng trình duyệt?
          <details><summary>Xem lời giải chi tiết</summary><div class="tlu-sol">
            a) URL đầy đủ: <strong><code>http://gaia.cs.umass.edu/cs453/index.html</code></strong>.<br/>
            b) Phiên bản: <strong><code>HTTP/1.1</code></strong>.<br/>
            c) Kết nối kiểu <strong><code>persistent</code></strong> (do có dòng <code>Connection: keep-alive</code>).<br/>
            d) <strong>Không xác định được</strong> từ riêng bản tin HTTP! Địa chỉ IP của máy khách nằm ở phần <strong>Header IPv4 (tầng Mạng L3)</strong> trong gói tin Wireshark, không nằm trong HTTP Request.
          </div></details>
        </div>
        <div class="tlu-ex">
          <strong>Bài 2.2 (Slide 61):</strong> Phản hồi từ Server:<br/>
          <code class="text-sm">HTTP/1.1 200 OK | Date: Tue, 07 Mar 2008 12:39:45 GMT | Last-Modified: Sat, 10 Dec 2005 18:27:46 GMT | Content-Length: 3874 | Connection: Keep-Alive | &lt;!doctype html...</code><br/>
          a) Server có tìm thấy file? b) Thời gian trả lời? c) Thời gian sửa đổi cuối? d) Số byte dữ liệu? e) 5 byte đầu tiên? f) Server có chấp nhận persistent?
          <details><summary>Xem lời giải chi tiết</summary><div class="tlu-sol">
            a) <strong>Có</strong> (mã <code>200 OK</code>).<br/>
            b) <strong><code>Tue, 07 Mar 2008 12:39:45 GMT</code></strong> (trường <code>Date</code>).<br/>
            c) <strong><code>Sat, 10 Dec 2005 18:27:46 GMT</code></strong> (trường <code>Last-Modified</code>).<br/>
            d) <strong><code>3.874 bytes</code></strong> (trường <code>Content-Length</code>).<br/>
            e) <strong><code>&lt;!doc</code></strong> (5 ký tự ASCII đầu tiên sau dòng trống <code>&lt;cr&gt;&lt;lf&gt;&lt;cr&gt;&lt;lf&gt;</code>).<br/>
            f) <strong>Có</strong> (<code>Connection: Keep-Alive</code>).
          </div></details>
        </div>
      `
    });
  }

  if (byId[3]) {
    byId[3].duration = "120 phút · 5 bài (Chuẩn slide TLU)";
    byId[3].lessons.push({
      id: "3.5",
      title: "Tiến hóa RDT (1.0→3.0) & Bài tập Checksum / Telnet",
      duration: "30 phút",
      html: `
        <p>Tổng hợp chi tiết phần tiến hóa giao thức truyền tin cậy <code>rdt1.0 → rdt3.0</code>, ví dụ tính <strong>Internet Checksum 48-bit bù 1</strong> và bài tập áp dụng từ bộ slide <strong>Chương 3 — ĐH Thủy Lợi</strong>.</p>
        <h4>3.5.1. Ẩn dụ 2 trại trẻ mồ côi &amp; Tiến hóa RDT (Slide 5, 29–33)</h4>
        <p>Trong slide TLU (Slide 5), quan hệ tầng Giao vận và tầng Mạng được ví như hai trại trẻ mồ côi A và B (mỗi trại 10 trẻ). <strong>Trại</strong> = Host; <strong>Trẻ em</strong> = Tiến trình; <strong>Thư</strong> = Thông điệp; <strong>Ann &amp; Bill</strong> (gom/chia thư) = Giao thức tầng giao vận (chỉ chạy ở đầu cuối); <strong>Bưu điện</strong> = Giao thức tầng mạng.</p>
        <div class="table-wrap mb-3"><table class="data-table">
          <thead><tr><th>Phiên bản</th><th>Giả thiết kênh truyền</th><th>Cơ chế mới bổ sung</th></tr></thead>
          <tbody>
            <tr><td class="fw-bold mono">rdt 1.0</td><td>Tin cậy hoàn toàn (không lỗi, không mất)</td><td>Chỉ gửi và nhận (<code>udt_send</code> / <code>rdt_rcv</code>).</td></tr>
            <tr><td class="fw-bold mono">rdt 2.0</td><td>Có lỗi bit (không mất gói)</td><td>Thêm <strong>Checksum</strong> + phản hồi <strong>ACK / NAK</strong> (Stop-and-Wait).</td></tr>
            <tr><td class="fw-bold mono">rdt 2.1</td><td>Lỗi cả gói dữ liệu lẫn gói ACK/NAK</td><td>Thêm <strong>số thứ tự 1-bit (0 và 1)</strong> để loại bỏ gói trùng lặp.</td></tr>
            <tr><td class="fw-bold mono">rdt 2.2</td><td>Giống 2.1 nhưng bỏ NAK</td><td>Chỉ dùng <strong>ACK kèm số thứ tự</strong>; nhận 2 ACK trùng → gửi lại.</td></tr>
            <tr><td class="fw-bold mono">rdt 3.0</td><td>Vừa lỗi bit vừa <strong>mất gói</strong></td><td>Thêm <strong>đồng hồ đếm ngược (Timer / Timeout)</strong> ít nhất 1 RTT.</td></tr>
          </tbody>
        </table></div>
        <h4>3.5.2. Ví dụ chuẩn: Tính Internet Checksum 48-bit (Slide 20)</h4>
        <div class="callout-example">
          Dữ liệu gồm 3 từ 16-bit: <code>W1 = 0110011001100000</code>, <code>W2 = 0101010101010101</code>, <code>W3 = 1000111100001100</code>.
          <ol>
            <li><code>W1 + W2 = 1011101110110101</code> (không có bit nhớ tràn).</li>
            <li>Cộng tiếp <code>W3</code>: <code>1 0100101011000001</code> → <strong>tràn 1 bit nhớ</strong> ở bên trái!</li>
            <li>Cộng vòng (wraparound) bit nhớ <code>1</code> vào cuối: <code>0100101011000010</code>.</li>
            <li>Lấy <strong>bù 1</strong> (đảo 0↔1): <strong><code>1011010100111101</code></strong> → ghi vào trường Checksum!</li>
          </ol>
        </div>
        <h4>3.5.3. Bài tập Chương 3 (Slide 21–22, 67 TLU)</h4>
        <div class="tlu-ex">
          <strong>Bài 1 (Slide 21):</strong> Tính Internet Checksum cho 2 từ 16-bit: <code>W1 = 1110 1011 0001 1100</code> và <code>W2 = 1010 0111 0110 0111</code>.
          <details><summary>Xem lời giải chi tiết</summary><div class="tlu-sol">
            <code>W1 + W2 = 1 1001 0010 1000 0011</code> (tràn 1 bit nhớ).<br/>
            Cộng vòng bit nhớ: <code>1001 0010 1000 0100</code>.<br/>
            Đảo bit (bù 1) ⇒ Checksum = <strong><code>0110 1101 0111 1011</code></strong>.
          </div></details>
        </div>
        <div class="tlu-ex">
          <strong>Bài 2 (Slide 21):</strong> Với UDP Checksum, lỗi 1 bit có thể không bị phát hiện không? Lỗi 2 bit có thể không bị phát hiện không?
          <details><summary>Xem lời giải chi tiết</summary><div class="tlu-sol">
            <strong>Lỗi 1 bit:</strong> Luôn <strong>bị phát hiện</strong> (vì chắc chắn làm đổi tổng ít nhất 1 cột bit).<br/>
            <strong>Lỗi 2 bit:</strong> <strong>Có thể KHÔNG bị phát hiện</strong> nếu 2 bit bị đảo ngược chiều nhau ở cùng một vị trí cột (vd một bit <code>0→1</code> ở W1 và một bit <code>1→0</code> ở W2), khiến tổng không đổi!
          </div></details>
        </div>
        <div class="tlu-ex">
          <strong>Bài 3 (Slide 67):</strong> Client A và Client B cùng mở phiên Telnet tới Server S (cổng 23). Nếu A và B là 2 máy <em>khác nhau</em>, cổng nguồn của A và B có thể giống nhau không? Nếu A và B là <em>cùng 1 máy</em> thì sao?
          <details><summary>Xem lời giải chi tiết</summary><div class="tlu-sol">
            - Nếu A và B <strong>khác host:</strong> <strong>CÓ THỂ giống nhau</strong>, vì Socket TCP phân biệt bằng bộ 4 <code>(Src IP, Src Port, Dst IP, Dst Port)</code> — do <code>Src IP</code> của A và B đã khác nhau.<br/>
            - Nếu A và B <strong>cùng 1 host:</strong> <strong>KHÔNG THỂ giống nhau</strong>, vì khi đó cả 4 thành phần sẽ trùng hệt nhau, hệ điều hành không thể phân kênh cho 2 tiến trình.
          </div></details>
        </div>
      `
    });
  }

  if (byId[4]) {
    byId[4].duration = "140 phút · 5 bài (Chuẩn slide TLU)";
    byId[4].lessons.push({
      id: "4.5",
      title: "ICMP, IPv6, Dijkstra & Bài tập tổng hợp TLU",
      duration: "30 phút",
      html: `
        <p>Bổ sung bảng 5 lớp IPv4 (A–E), công thức tính nhanh lớp C, <strong>bảng mã ICMP Type/Code</strong>, rút gọn IPv6, ví dụ Dijkstra và các bài tập tổng hợp từ bộ slide <strong>Chương 4 — ĐH Thủy Lợi</strong>.</p>
        <h4>4.5.1. Kiến trúc Router, 5 lớp IPv4 &amp; Công thức tính nhanh</h4>
        <ul>
          <li><strong>Kiến trúc Router gồm 4 phần (Slide 6):</strong> Các cổng vào, Mạng chuyển mạch (<em>switching fabric</em>), Các cổng ra và Bộ xử lý định tuyến.</li>
          <li><strong>2 lớp IPv4 còn lại:</strong> <strong>Lớp D</strong> (<code>224–239</code>, tiền tố <code>1110</code>) dùng cho <em>Multicast</em>; <strong>Lớp E</strong> (<code>240–255</code>, tiền tố <code>1111</code>) để <em>Dự phòng</em>.</li>
          <li><strong>Công thức tính nhanh mạng con lớp C (Slide 31):</strong> Mượn <code>s</code> bit ⇒ <code>K = 2^s</code> mạng con; mỗi mạng có <code>M = 2^(8-s)</code> IP (<code>M - 2</code> host). Với mạng con thứ <code>i = 1..K</code>, octet cuối của: <strong>Network</strong> = <code>(i-1)×M</code>; <strong>Host đầu</strong> = <code>(i-1)×M + 1</code>; <strong>Host cuối</strong> = <code>i×M - 2</code>; <strong>Broadcast</strong> = <code>i×M - 1</code>.</li>
          <li><strong>Số bit subnet tối đa mượn được (Slide 25):</strong> <code>host_id - 2</code> (Lớp A: 22 bit, Lớp B: 14 bit, Lớp C: 6 bit).</li>
          <li><strong>Rút gọn IPv6 (Slide 54):</strong> Bỏ các số 0 đứng đầu mỗi nhóm hex và gộp 1 cụm các nhóm 0 liên tiếp thành <code>::</code>:<br/>
          <code>2001:0ABC:00AB:000A:0000:0000:0000:1001</code> → <strong><code>2001:ABC:AB:A::1001</code></strong>.</li>
        </ul>
        <h4>4.5.2. Bảng mã ICMP Type / Code thường gặp (Slide 50)</h4>
        <div class="table-wrap mb-3"><table class="data-table">
          <thead><tr><th>Type</th><th>Code</th><th>Ý nghĩa</th></tr></thead>
          <tbody>
            <tr><td class="fw-bold mono">0</td><td class="mono">0</td><td>Echo Reply (phản hồi <code>ping</code>)</td></tr>
            <tr><td class="fw-bold mono">3</td><td class="mono">0 / 1 / 2 / 3</td><td>Không tới được: mạng (0) / host (1) / giao thức (2) / cổng đích (3)</td></tr>
            <tr><td class="fw-bold mono">8</td><td class="mono">0</td><td>Echo Request (yêu cầu <code>ping</code>)</td></tr>
            <tr><td class="fw-bold mono">11</td><td class="mono">0</td><td>TTL quá hạn (Time Exceeded — dùng bởi <code>traceroute</code>)</td></tr>
            <tr><td class="fw-bold mono">12</td><td class="mono">0</td><td>IP Header không hợp lệ</td></tr>
          </tbody>
        </table></div>
        <h4>4.5.3. Bài tập tổng hợp Chương 4 (Slide 83–84 TLU)</h4>
        <div class="tlu-ex">
          <strong>Bài 1 (Slide 83):</strong> Cho 2 địa chỉ IP <code>192.168.5.9/28</code> và <code>192.168.5.39/28</code>. Tìm Network ID, Broadcast của từng IP và cho biết 2 máy có cùng mạng không?
          <details><summary>Xem lời giải chi tiết</summary><div class="tlu-sol">
            <code>/28</code> ⇒ Mask <code>255.255.255.240</code>, bước nhảy <code>M = 256 - 240 = 16</code> (14 host/mạng).<br/>
            - <code>192.168.5.9/28</code> thuộc khối <code>0..15</code> ⇒ Network: <strong><code>192.168.5.0/28</code></strong>, Broadcast: <strong><code>192.168.5.15</code></strong>.<br/>
            - <code>192.168.5.39/28</code> thuộc khối <code>32..47</code> ⇒ Network: <strong><code>192.168.5.32/28</code></strong>, Broadcast: <strong><code>192.168.5.47</code></strong>.<br/>
            ⇒ Hai máy <strong>KHÔNG cùng mạng con</strong> (phải đi qua Router để giao tiếp).
          </div></details>
        </div>
        <div class="tlu-ex">
          <strong>Bài 2 (Slide 83):</strong> Chia mạng lớp B <code>139.12.0.0/16</code> thành <strong>5 mạng con</strong>. Xác định subnet mask mới và số host mỗi mạng.
          <details><summary>Xem lời giải chi tiết</summary><div class="tlu-sol">
            Cần <code>2^s ≥ 5</code> ⇒ mượn <strong><code>s = 3</code> bit</strong> (tạo ra 8 mạng con, dùng 5).<br/>
            Subnet mask mới: <code>16 + 3 = <strong>/19</strong></code> (<code>255.255.224.0</code>), bước nhảy ở octet 3 là <code>256 - 224 = 32</code>.<br/>
            Số bit host còn lại: <code>h = 16 - 3 = 13</code> ⇒ <code>2^13 - 2 = <strong>8.190 host</strong></code> mỗi mạng.<br/>
            5 mạng con đầu: <code>139.12.0.0/19</code>, <code>139.12.32.0/19</code>, <code>139.12.64.0/19</code>, <code>139.12.96.0/19</code>, <code>139.12.128.0/19</code>.
          </div></details>
        </div>
        <div class="tlu-ex">
          <strong>Bài 6 (Slide 84):</strong> Gửi datagram <code>3.000 bytes</code> (ID = 422) qua liên kết <code>MTU = 500 bytes</code>. Xác định số mảnh sinh ra và giá trị các trường (Length, MF, Offset).
          <details><summary>Xem lời giải chi tiết</summary><div class="tlu-sol">
            Header IPv4 = 20B ⇒ dữ liệu gốc = <code>2.980B</code>. Mỗi mảnh chứa tối đa <code>500 - 20 = 480B</code> dữ liệu (chia hết cho 8: <code>480 / 8 = 60</code>).<br/>
            <code>2.980 / 480 = 6</code> mảnh đầy (2.880B) dư <code>100B</code> ⇒ sinh ra <strong>7 mảnh</strong> (tất cả có <code>ID = 422</code>):<br/>
            - Mảnh 1..6: <code>Length = 500</code> (Data 480B), <code>MF = 1</code>, <code>Offset = 0, 60, 120, 180, 240, 300</code>.<br/>
            - Mảnh 7 (cuối): <code>Length = 120</code> (Header 20B + Data 100B), <strong><code>MF = 0</code></strong>, <code>Offset = 360</code>.
          </div></details>
        </div>
      `
    });
  }

  if (byId[5]) {
    byId[5].duration = "120 phút · 5 bài (Chuẩn slide TLU)";
    byId[5].lessons.push({
      id: "5.5",
      title: "CRC, ALOHA/Token, Chuẩn IEEE 802.3 & WLAN",
      duration: "30 phút",
      html: `
        <p>Bổ sung đầy đủ các phần quan trọng từ bộ slide <strong>Bài 5 — Tầng liên kết (ĐH Thủy Lợi)</strong>: chia CRC từng bước, 3 nhóm đa truy nhập, chuẩn Ethernet IEEE 802.3, 3 loại Hub/Bridge và mục <strong>5.5 Wireless LAN (WLAN)</strong>.</p>
        <h4>5.5.1. 3 nhóm giao thức Đa truy nhập (Slide 24–35)</h4>
        <ul>
          <li><strong>Phân chia kênh (Channel Partitioning):</strong> <code>TDMA</code> (khe thời gian), <code>FDMA</code> (băng tần), <code>CDMA</code> (mã trải phổ). Hiệu quả khi tải nặng, lãng phí khi tải nhẹ.</li>
          <li><strong>Truy nhập ngẫu nhiên (Random Access):</strong> <strong>Slotted ALOHA</strong> (đồng bộ khe thời gian, hiệu suất tối đa <strong><code>1/e ≈ 37%</code></strong>); <strong>Pure ALOHA</strong> (không đồng bộ, hiệu suất tối đa <code>1/(2e) ≈ 18%</code>); <strong>CSMA/CD</strong> (nghe trước khi truyền, phát hiện va chạm).</li>
          <li><strong>Theo phiên lần lượt (Taking Turns):</strong> <strong>Token Bus (IEEE 802.4)</strong> và <strong>Token Ring (IEEE 802.5)</strong> — trạm nào cầm thẻ bài (Token) mới được truyền.</li>
        </ul>
        <h4>5.5.2. Chuẩn IEEE 802.3, 3 loại Hub &amp; Bridge (Slide 47–55)</h4>
        <ul>
          <li><strong>IEEE 802.3:</strong> <code>10BASE-T</code> (10 Mbps, UTP), <code>Fast Ethernet 802.3u</code> (100 Mbps: 100BASE-TX/T4/FX), <code>Gigabit Ethernet 802.3z</code> (1000BASE-SX/LX/CX), <code>1000BASE-T (802.3ab)</code> (4 đôi UTP Cat5/Cat6, tối đa 100m).</li>
          <li><strong>3 loại Hub (tầng 1):</strong> <em>Thụ động</em> (Passive — chỉ nối dây), <em>Chủ động</em> (Active — khuếch đại tín hiệu), <em>Thông minh</em> (Intelligent — có khả năng quản trị/báo trạng thái). <strong>Bridge (tầng 2)</strong> nối 2 đoạn mạng để lọc và giảm lưu lượng dựa trên MAC.</li>
          <li><strong>Kiểm tra MAC thực tế (Slide 44):</strong> Trên Windows CMD gõ lệnh <code>ipconfig /all</code> → xem dòng <em>Physical Address</em>.</li>
        </ul>
        <h4>5.5.3. Wireless LAN — Chuẩn IEEE 802.11 (Slide 61–64)</h4>
        <div class="table-wrap mb-3"><table class="data-table">
          <thead><tr><th>Chuẩn</th><th>Năm</th><th>Tần số</th><th>Tốc độ tối đa</th><th>Phạm vi trong nhà</th></tr></thead>
          <tbody>
            <tr><td class="fw-bold">802.11a</td><td>1999</td><td>5 GHz</td><td>54 Mbps</td><td>100 ft</td></tr>
            <tr><td class="fw-bold">802.11b</td><td>1999</td><td>2.4 GHz</td><td>11 Mbps</td><td>100 ft</td></tr>
            <tr><td class="fw-bold">802.11g</td><td>2003</td><td>2.4 GHz</td><td>54 Mbps</td><td>125 ft</td></tr>
            <tr><td class="fw-bold">802.11n (MIMO)</td><td>2009</td><td>2.4 / 5 GHz</td><td>600 Mbps</td><td>225 ft</td></tr>
            <tr><td class="fw-bold">802.11ac</td><td>2013</td><td>5 GHz</td><td>1 Gbps</td><td>90 ft</td></tr>
          </tbody>
        </table></div>
        <p><strong>Thành phần WLAN:</strong> <em>Station</em> (trạm), <em>Access Point (AP)</em>, <em>Wireless Medium</em> (sóng RF/hồng ngoại). Khối cơ bản là <strong>BSS (Basic Service Set)</strong> gồm 2 loại: <em>Independent BSS (Ad-hoc)</em> (không cần AP) và <em>Infrastructure BSS</em> (có AP trung tâm).</p>
        <h4>5.5.4. Ví dụ &amp; Bài tập Mã vòng CRC (Slide 17, 19 TLU)</h4>
        <div class="callout-example">
          <strong>Ví dụ chuẩn (Slide 17):</strong> Cho <code>D = 10101001</code>, đa thức sinh <code>G = 1001</code> (4 bit ⇒ <code>r = 3</code>).<br/>
          Nhân <code>D × 2^3 = 10101001000</code>, chia modulo-2 (XOR) cho <code>1001</code> thu được phần dư <strong><code>R = 110</code></strong> ⇒ chuỗi gửi đi <code>&lt;D, R&gt; = <strong>10101001110</strong></code>.
        </div>
        <div class="tlu-ex">
          <strong>Bài 1 (Slide 19):</strong> Cho <code>D = 10100101</code>, đa thức sinh <code>G = X^4 + X + 1</code>. Tìm mã CRC (<code>R</code>) và chuỗi <code>&lt;D, R&gt;</code>.
          <details><summary>Xem lời giải chi tiết</summary><div class="tlu-sol">
            Đổi <code>G = 1.X^4 + 0.X^3 + 0.X^2 + 1.X^1 + 1.X^0 = <strong>10011</strong></code> (5 bit ⇒ <code>r = 4</code>).<br/>
            Thêm 4 bit 0: <code>101001010000</code>. Chia modulo-2 (XOR) cho <code>10011</code>:<br/>
            <code>10100 XOR 10011 = 00111</code> → hạ <code>10</code> → <code>11110 XOR 10011 = 01101</code> → hạ <code>1</code> → <code>11011 XOR 10011 = 01000</code> → hạ <code>0</code> → <code>10000 XOR 10011 = 00011</code> → hạ <code>000</code> → <code>11000 XOR 10011 = 01011</code> ⇒ dư 4 bit <strong><code>R = 1011</code></strong> ⇒ chuỗi gửi đi <code>&lt;D, R&gt; = <strong>101001011011</strong></code>.<br/>
            <em>Mẹo kiểm tra:</em> Chia lại <code>101001011011</code> XOR cho <code>10011</code> sẽ ra dư đúng <code>0000</code>!
          </div></details>
        </div>
      `
    });
  }
})();
