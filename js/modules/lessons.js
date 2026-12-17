(function () {
  const DONE_KEY = "netwiz_completed_chapters_v1";

  const CHAPTER_DATA = [
    {
      id: 1,
      code: "Chương 1",
      title: "Tổng quan & Mô hình OSI / TCP-IP",
      duration: "25 phút",
      practiceHref: "student-packet-sim.html",
      practiceLabel: "Thực hành: Phòng Lab Gói tin",
      analogy: "Gửi một gói tin qua mạng giống như gửi thư bưu điện lồng nhiều phong bì: tầng trên tạo nội dung thư, các tầng dưới lần lượt bọc thêm phong bì ghi Cổng (phòng ban), IP (địa chỉ nhà) và MAC (trạm chuyển tiếp kế tiếp).",
      objectives: [
        "Hiểu vai trò của kiến trúc phân tầng trong truyền thông mạng.",
        "Phân biệt 7 tầng OSI và 5 tầng TCP/IP cùng đơn vị dữ liệu (PDU).",
        "Nắm chắc quá trình Đóng gói (Encapsulation) ở máy gửi và Mở gói (Decapsulation) ở máy nhận."
      ],
      table: {
        headers: ["Tầng TCP/IP", "Tương ứng OSI", "Đơn vị PDU", "Giao thức / Thiết bị tiêu biểu"],
        rows: [
          ["Application (L5/L7)", "Application, Presentation, Session", "Data (Dữ liệu)", "HTTP, HTTPS, DNS, FTP, SSH"],
          ["Transport (L4)", "Transport", "Segment / Datagram", "TCP, UDP (số hiệu cổng Port)"],
          ["Network (L3)", "Network", "Packet (Gói tin)", "IPv4, IPv6, ICMP · Router"],
          ["Data Link (L2)", "Data Link", "Frame (Khung)", "Ethernet, Wi-Fi (MAC) · Switch"],
          ["Physical (L1)", "Physical", "Bits (0 / 1)", "Cáp đồng Cat6, cáp quang · Hub"]
        ]
      },
      summary: "Quy tắc vàng: IP định danh điểm đầu-cuối (giữ nguyên suốt hành trình); MAC định danh từng chặng LAN cục bộ (đổi mới mỗi khi đi qua Router)."
    },
    {
      id: 2,
      code: "Chương 2",
      title: "Tầng Ứng dụng & Giao thức Cổng (Port)",
      duration: "20 phút",
      practiceHref: "student-protocol-flashcards.html",
      practiceLabel: "Thực hành: Thẻ Giao thức & Đố nhanh",
      analogy: "Nếu địa chỉ IP là địa chỉ của một tòa chung cư, thì số hiệu cổng (Port) chính là số phòng cụ thể để người giao hàng biết phải gõ cửa Web Server (phòng 80/443) hay DNS Server (phòng 53).",
      objectives: [
        "Hiểu mô hình Client–Server và cơ chế ánh xạ dịch vụ bằng số hiệu cổng (0–65535).",
        "Ghi nhớ các cổng well-known phổ biến nhất: HTTP, HTTPS, FTP, SSH, DNS, DHCP, SMTP.",
        "Hiểu luồng phân giải tên miền DNS trước khi trình duyệt tải trang web."
      ],
      table: {
        headers: ["Giao thức", "Số cổng", "Giao vận", "Công dụng chính"],
        rows: [
          ["HTTP", "80", "TCP", "Truyền tải trang web (không mã hóa)"],
          ["HTTPS", "443", "TCP", "Truyền tải trang web có mã hóa TLS/SSL"],
          ["DNS", "53", "UDP / TCP", "Phân giải tên miền sang địa chỉ IP"],
          ["FTP", "21 / 20", "TCP", "Truyền tải tập tin giữa Client và Server"],
          ["SSH", "22", "TCP", "Điều khiển thiết bị từ xa có mã hóa"],
          ["DHCP", "67 / 68", "UDP", "Cấp phát tự động IP, Mask, Gateway, DNS"]
        ]
      },
      summary: "Mẹo ôn thi: Các cổng 0–1023 là Well-Known Ports. Khi gõ netwiz.edu.vn, máy tính luôn hỏi DNS (53/UDP) lấy IP trước, rồi mới gửi HTTP/HTTPS (80/443 TCP)."
    },
    {
      id: 3,
      code: "Chương 3",
      title: "Tầng Giao vận (TCP & UDP)",
      duration: "25 phút",
      practiceHref: "student-packet-sim.html",
      practiceLabel: "Thực hành: So sánh HTTP vs DNS",
      analogy: "TCP giống như gửi thư bảo đảm có ký nhận (gọi trước xác nhận rồi mới gửi, mất thì gửi lại). UDP giống như gửi bưu thiếp thường: nhanh, nhẹ, không chờ ký nhận.",
      objectives: [
        "So sánh điểm mạnh/yếu và tình huống sử dụng của TCP và UDP.",
        "Trình bày được cơ chế bắt tay 3 bước TCP (SYN → SYN-ACK → ACK).",
        "Hiểu vai trò của số thứ tự (Seq), số xác nhận (ACK) và Checksum."
      ],
      table: {
        headers: ["Tiêu chí", "TCP (Transmission Control)", "UDP (User Datagram)"],
        rows: [
          ["Kết nối", "Hướng kết nối (bắt tay 3 bước)", "Không kết nối (gửi trực tiếp)"],
          ["Độ tin cậy", "Cao (có xác nhận & truyền lại)", "Thấp (best-effort, có thể mất gói)"],
          ["Tốc độ / Overhead", "Chậm hơn, header tối thiểu 20 bytes", "Rất nhanh, header chỉ 8 bytes"],
          ["Ứng dụng điển hình", "Web (HTTP/HTTPS), Email, FTP, SSH", "DNS, DHCP, Video Call, Game Online"]
        ]
      },
      summary: "Bắt tay 3 bước TCP: (1) Client gửi SYN → (2) Server trả lời SYN-ACK → (3) Client gửi ACK → Kênh truyền tin cậy sẵn sàng."
    },
    {
      id: 4,
      code: "Chương 4",
      title: "Tầng Mạng, Địa chỉ IPv4 & Chia Subnet",
      duration: "35 phút",
      practiceHref: "student-network-calculation.html",
      practiceLabel: "Thực hành: Bảng tính Subnet 32-bit",
      analogy: "Chia subnet giống như chia một khu đất lớn (1 dải IP) thành các lô đất nhỏ hơn (các phòng ban) vừa đủ dùng để không lãng phí địa chỉ và dễ quản lý bảo mật.",
      objectives: [
        "Đọc hiểu địa chỉ IPv4 32-bit chia thành 4 octet và ký hiệu CIDR (/n).",
        "Tính chính xác Network ID, Broadcast, Subnet Mask và dải host hợp lệ.",
        "Áp dụng công thức 2^h - 2 (với h = 32 - n) để chọn subnet phù hợp số máy."
      ],
      table: {
        headers: ["Bước tính", "Công thức", "Ví dụ: 192.168.10.45 /26"],
        rows: [
          ["1. Số bit host (h)", "h = 32 - prefix", "h = 32 - 26 = 6 bit"],
          ["2. Bước nhảy (Block size)", "2^(h mod 8)", "2^6 = 64 (các khối: 0, 64, 128, 192)"],
          ["3. Địa chỉ mạng (Network)", "IP AND Subnet Mask", "192.168.10.0 /26"],
          ["4. Địa chỉ quảng bá (Broadcast)", "Network tiếp theo - 1", "192.168.10.63"],
          ["5. Số host hợp lệ", "2^h - 2", "2^6 - 2 = 62 (từ .1 đến .62)"]
        ]
      },
      summary: "Luôn nhớ trừ 2 địa chỉ đầu (Network ID) và cuối (Broadcast) khi tính số host gán được cho máy tính trong một mạng con!"
    },
    {
      id: 5,
      code: "Chương 5",
      title: "Tầng Liên kết dữ liệu & Thiết kế Tô pô LAN",
      duration: "30 phút",
      practiceHref: "student-topology-editor.html",
      practiceLabel: "Thực hành: Vẽ sơ đồ Topology",
      analogy: "Trong văn phòng 8 máy + 1 Server: Hub như chiếc loa phóng thanh (ai nói cả phòng đều nghe, dễ ồn ào xung đột); Switch như tổng đài thông minh nối riêng 2 người; Router là cánh cổng kết nối ra ngoài Internet.",
      objectives: [
        "Phân biệt địa chỉ vật lý MAC (48-bit hex) và địa chỉ logic IP (32-bit).",
        "So sánh cách hoạt động của Hub (L1), Switch (L2) và Router (L3).",
        "Biết cách bố trí thiết bị hợp lý và kiểm tra lỗi cô lập/trùng IP khi vẽ tô pô."
      ],
      table: {
        headers: ["Thiết bị", "Tầng hoạt động", "Cơ chế xử lý", "Miền xung đột / Quảng bá"],
        rows: [
          ["Hub", "Tầng 1 (Physical)", "Khuếch đại bit, phát ra mọi cổng", "1 miền xung đột chung (dễ nghẽn)"],
          ["Switch", "Tầng 2 (Data Link)", "Đọc MAC đích, tra MAC Table", "Mỗi cổng 1 miền xung đột (tối ưu LAN)"],
          ["Router", "Tầng 3 (Network)", "Đọc IP đích, tra Routing Table, đổi MAC", "Tách cả miền quảng bá (nối các LAN)"]
        ]
      },
      summary: "Nguyên tắc thiết kế LAN chuẩn: Các PC & Server cùng phòng ban nối vào Switch (L2); nối Switch lên Router (L3) khi cần sang mạng khác hoặc ra Internet."
    }
  ];

  function getCompleted() {
    try {
      return JSON.parse(localStorage.getItem(DONE_KEY) || "[1]");
    } catch {
      return [1];
    }
  }

  function saveCompleted(arr) {
    localStorage.setItem(DONE_KEY, JSON.stringify(arr));
  }

  function initLessonsPage() {
    const params = new URLSearchParams(location.search);
    let activeId = Number(params.get("chapter")) || 1;
    if (!CHAPTER_DATA.some((c) => c.id === activeId)) activeId = 1;

    const listEl = document.getElementById("lessonChapterList");
    const contentEl = document.getElementById("lessonContentArea");
    const pctEl = document.getElementById("lessonProgressPct");
    const barEl = document.getElementById("lessonProgressBar");

    function render() {
      const done = getCompleted();
      const pct = Math.round((done.length / CHAPTER_DATA.length) * 100);
      if (pctEl) pctEl.textContent = `${done.length} / ${CHAPTER_DATA.length} chương (${pct}%)`;
      if (barEl) barEl.style.width = `${pct}%`;

      listEl.innerHTML = CHAPTER_DATA.map((c) => {
        const isDone = done.includes(c.id);
        const isCur = c.id === activeId;
        return `
          <div class="thm-task-card ${isCur ? "active" : ""} ${isDone ? "done" : ""}" data-chap="${c.id}">
            <div class="flex justify-between items-center mb-1">
              <span class="badge ${isCur ? "badge-primary" : "badge-neutral"}">${c.code}</span>
              ${isDone ? `<span class="badge badge-success">Đã học</span>` : `<span class="text-sm text-muted">${c.duration}</span>`}
            </div>
            <div class="fw-bold text-sm">${c.title}</div>
          </div>
        `;
      }).join("");

      listEl.querySelectorAll("[data-chap]").forEach((el) => {
        el.addEventListener("click", () => {
          activeId = Number(el.dataset.chap);
          history.replaceState(null, "", `?chapter=${activeId}`);
          render();
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
      });

      const ch = CHAPTER_DATA.find((c) => c.id === activeId);
      const isDone = done.includes(ch.id);
      contentEl.innerHTML = `
        <div class="card">
          <div class="flex justify-between items-center flex-wrap gap-2 mb-3">
            <div class="flex items-center gap-2">
              <span class="badge badge-primary">${ch.code}</span>
              <span class="badge badge-neutral">Thời lượng: ${ch.duration}</span>
            </div>
            <a class="btn btn-primary btn-sm" href="${ch.practiceHref}">${ch.practiceLabel}</a>
          </div>

          <h2 class="page-title" style="font-size:1.5rem;margin-bottom:14px;">${ch.title}</h2>

          <div class="alert alert-info mb-4">
            <strong>Ẩn dụ dễ hiểu:</strong> ${ch.analogy}
          </div>

          <h3 class="card-title mb-2">1. Mục tiêu cần nắm vững</h3>
          <ul class="text-muted mb-4" style="padding-left:20px;line-height:1.8;">
            ${ch.objectives.map((o) => `<li>${o}</li>`).join("")}
          </ul>

          <h3 class="card-title mb-2">2. Kiến thức trọng tâm & Bảng đối chiếu</h3>
          <div class="table-wrap mb-4">
            <table class="data-table">
              <thead><tr>${ch.table.headers.map((h) => `<th>${h}</th>`).join("")}</tr></thead>
              <tbody>${ch.table.rows.map((r) => `<tr>${r.map((cell, i) => `<td class="${i === 0 ? "fw-bold" : "text-muted"}">${cell}</td>`).join("")}</tr>`).join("")}</tbody>
            </table>
          </div>

          <div class="alert alert-success mb-4">
            <strong>Ghi nhớ nhanh trước khi thi:</strong> ${ch.summary}
          </div>

          <div class="flex justify-between items-center flex-wrap gap-2">
            <button type="button" class="btn btn-secondary btn-sm" id="prevChapBtn" ${ch.id === 1 ? "disabled" : ""}>Chương trước</button>
            <div class="flex gap-2 flex-wrap">
              <button type="button" class="btn ${isDone ? "btn-secondary" : "btn-success"} btn-sm" id="toggleDoneBtn">
                ${isDone ? "Bỏ đánh dấu đã học" : "Đánh dấu hoàn thành chương"}
              </button>
              <a class="btn btn-primary btn-sm" href="${ch.practiceHref}">${ch.practiceLabel}</a>
            </div>
            <button type="button" class="btn btn-secondary btn-sm" id="nextChapBtn" ${ch.id === CHAPTER_DATA.length ? "disabled" : ""}>Chương tiếp theo</button>
          </div>
        </div>
      `;

      document.getElementById("prevChapBtn")?.addEventListener("click", () => { if (activeId > 1) { activeId--; render(); } });
      document.getElementById("nextChapBtn")?.addEventListener("click", () => { if (activeId < CHAPTER_DATA.length) { activeId++; render(); } });
      document.getElementById("toggleDoneBtn")?.addEventListener("click", () => {
        const cur = getCompleted();
        const next = cur.includes(ch.id) ? cur.filter((x) => x !== ch.id) : [...cur, ch.id];
        saveCompleted(next);
        window.NetWizUI.toast(next.includes(ch.id) ? `Đã hoàn thành ${ch.code}!` : `Đã bỏ đánh dấu ${ch.code}`, "success");
        render();
      });
    }

    render();
  }

  window.NetWizLessons = { initLessonsPage, getCompleted, CHAPTER_COUNT: CHAPTER_DATA.length };
})();
