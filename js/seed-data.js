/* ==========================================================================
   NetWiz — Seed Data (mirrors db.json for LocalStorage fallback)
   ========================================================================== */
window.NETWIZ_SEED = {
  users: [
    { id: 1, name: "Vũ Minh Phương", email: "phuong.vm@netwiz.edu.vn", password: "123456", role: "student", studentCode: "SV2024001", className: "CSE122-K66", status: "active", avatar: "VP", createdAt: "2026-09-01T08:00:00Z", updatedAt: "2026-12-01T10:30:00Z" },
    { id: 2, name: "Nguyễn Hoàng Nam", email: "nam.nh@netwiz.edu.vn", password: "123456", role: "student", studentCode: "SV2024002", className: "CSE122-K66", status: "active", avatar: "NN", createdAt: "2026-09-01T08:05:00Z", updatedAt: "2026-12-02T09:15:00Z" },
    { id: 3, name: "Trần Thị Lan Anh", email: "anh.ttl@netwiz.edu.vn", password: "123456", role: "student", studentCode: "SV2024003", className: "CSE122-K66", status: "active", avatar: "LA", createdAt: "2026-09-01T08:10:00Z", updatedAt: "2026-12-03T14:20:00Z" },
    { id: 4, name: "Lê Quốc Bảo", email: "bao.lq@netwiz.edu.vn", password: "123456", role: "student", studentCode: "SV2024004", className: "CSE122-K66", status: "disabled", avatar: "QB", createdAt: "2026-09-02T09:00:00Z", updatedAt: "2026-11-20T11:00:00Z" },
    { id: 5, name: "TS. Phạm Đức Hùng", email: "hung.pd@netwiz.edu.vn", password: "123456", role: "teacher", studentCode: "GV001", className: "Bộ môn Mạng & Truyền thông", status: "active", avatar: "PH", createdAt: "2026-08-15T07:30:00Z", updatedAt: "2026-12-01T08:00:00Z" },
    { id: 6, name: "ThS. Đặng Thu Hà", email: "ha.dt@netwiz.edu.vn", password: "123456", role: "teacher", studentCode: "GV002", className: "Bộ môn Mạng & Truyền thông", status: "active", avatar: "DH", createdAt: "2026-08-20T07:45:00Z", updatedAt: "2026-11-28T16:10:00Z" },
    { id: 7, name: "Quản trị viên Hệ thống", email: "admin@netwiz.edu.vn", password: "123456", role: "admin", studentCode: "ADM01", className: "Trung tâm CNTT", status: "active", avatar: "AD", createdAt: "2026-08-01T00:00:00Z", updatedAt: "2026-12-05T12:00:00Z" }
  ],
  courses: [
    { id: 1, code: "CSE204", title: "Mạng máy tính cơ bản", description: "Kiến trúc phân tầng OSI/TCP-IP, địa chỉ IPv4, chia subnet, chuyển mạch và định tuyến.", instructorId: 5, credits: 3, status: "active", createdAt: "2026-08-25T08:00:00Z", updatedAt: "2026-11-01T10:00:00Z" },
    { id: 2, code: "CSE305", title: "Thực hành Thiết kế Tô pô Mạng", description: "Thiết kế mạng LAN/WAN văn phòng, cấu hình Switch VLAN và Router định tuyến tĩnh/động.", instructorId: 5, credits: 2, status: "active", createdAt: "2026-08-26T08:00:00Z", updatedAt: "2026-11-10T10:00:00Z" },
    { id: 3, code: "CSE310", title: "Giao thức TCP/IP nâng cao", description: "Phân tích sâu gói tin HTTP, DNS, TLS, TCP Congestion Control và NAT.", instructorId: 6, credits: 3, status: "active", createdAt: "2026-09-01T08:00:00Z", updatedAt: "2026-11-15T10:00:00Z" },
    { id: 4, code: "CSE312", title: "Quản trị & Giám sát Mạng", description: "SNMP, syslog, kiểm tra kết nối ICMP/Traceroute và xử lý sự cố tầng 2/3.", instructorId: 6, credits: 2, status: "active", createdAt: "2026-09-05T08:00:00Z", updatedAt: "2026-11-18T10:00:00Z" },
    { id: 5, code: "CSE122-LAB", title: "Học liệu trực quan NetWiz", description: "Kho bài giảng mô phỏng luồng gói tin, kéo thả sơ đồ tô pô và luyện tập chia subnet.", instructorId: 5, credits: 1, status: "closed", createdAt: "2026-09-10T08:00:00Z", updatedAt: "2026-12-01T09:00:00Z" }
  ],
  chapters: [
    { id: 1, courseId: 1, order: 1, title: "Chương 1: Tổng quan & Mô hình OSI / TCP-IP", summary: "Nguyên lý đóng gói (Encapsulation) và mở gói (Decapsulation) qua 5 tầng TCP/IP.", status: "active", createdAt: "2026-09-01T08:00:00Z", updatedAt: "2026-10-01T08:00:00Z" },
    { id: 2, courseId: 1, order: 2, title: "Chương 2: Tầng Ứng dụng & Giao thức Cổng", summary: "HTTP/HTTPS, DNS, FTP, SMTP, SSH và cách ánh xạ số hiệu cổng (Port).", status: "active", createdAt: "2026-09-02T08:00:00Z", updatedAt: "2026-10-02T08:00:00Z" },
    { id: 3, courseId: 1, order: 3, title: "Chương 3: Tầng Giao vận (TCP & UDP)", summary: "Bắt tay 3 bước TCP, kiểm soát luồng, cổng nguồn/đích và truyền không kết nối UDP.", status: "active", createdAt: "2026-09-03T08:00:00Z", updatedAt: "2026-10-03T08:00:00Z" },
    { id: 4, courseId: 1, order: 4, title: "Chương 4: Tầng Mạng, Địa chỉ IPv4 & Chia Subnet", summary: "Cấu trúc IP 32-bit, CIDR, Subnet Mask, tính Network/Broadcast và bảng định tuyến.", status: "active", createdAt: "2026-09-04T08:00:00Z", updatedAt: "2026-10-04T08:00:00Z" },
    { id: 5, courseId: 1, order: 5, title: "Chương 5: Tầng Liên kết dữ liệu & Thiết kế Tô pô LAN", summary: "Địa chỉ MAC, khung Ethernet, Switch học bảng MAC, Hub và kết nối qua Router.", status: "active", createdAt: "2026-09-05T08:00:00Z", updatedAt: "2026-10-05T08:00:00Z" },
    { id: 6, courseId: 2, order: 6, title: "Chương 6: Thực hành Tổng hợp & Gỡ lỗi Mạng", summary: "Phân tích lỗi sai IP gateway, đứt liên kết và kiểm chứng luồng gói tin thực tế.", status: "archived", createdAt: "2026-09-06T08:00:00Z", updatedAt: "2026-11-10T08:00:00Z" }
  ],
  lessons: [
    { id: 1, chapterId: 1, title: "Hành trình một gói tin HTTP qua 5 tầng TCP/IP", duration: "25 phút", type: "simulation", status: "published", createdAt: "2026-09-05T08:00:00Z", updatedAt: "2026-11-01T08:00:00Z" },
    { id: 2, chapterId: 2, title: "Ghi nhớ nhanh 12 cổng giao thức phổ biến nhất", duration: "15 phút", type: "flashcard", status: "published", createdAt: "2026-09-06T08:00:00Z", updatedAt: "2026-11-02T08:00:00Z" },
    { id: 3, chapterId: 3, title: "So sánh TCP và UDP qua tình huống HTTP vs DNS", duration: "20 phút", type: "simulation", status: "published", createdAt: "2026-09-07T08:00:00Z", updatedAt: "2026-11-03T08:00:00Z" },
    { id: 4, chapterId: 4, title: "Chia mạng con (Subnetting) trực quan bằng bit nhị phân", duration: "30 phút", type: "calculation", status: "published", createdAt: "2026-09-08T08:00:00Z", updatedAt: "2026-11-04T08:00:00Z" },
    { id: 5, chapterId: 5, title: "Thiết kế sơ đồ mạng văn phòng 8 máy + 1 Server", duration: "35 phút", type: "topology", status: "published", createdAt: "2026-09-09T08:00:00Z", updatedAt: "2026-11-05T08:00:00Z" },
    { id: 6, chapterId: 5, title: "Sự khác biệt giữa Hub (L1), Switch (L2) và Router (L3)", duration: "20 phút", type: "reading", status: "published", createdAt: "2026-09-10T08:00:00Z", updatedAt: "2026-11-06T08:00:00Z" }
  ],
  devices: [
    { id: 1, type: "PC", name: "PC-01", layer: "L7 (End Host)", defaultIp: "192.168.1.10", defaultMask: "255.255.255.0", ports: 1, status: "active", description: "Máy trạm người dùng cuối, hỗ trợ đầy đủ 5 tầng TCP/IP.", createdAt: "2026-08-20T08:00:00Z", updatedAt: "2026-11-01T08:00:00Z" },
    { id: 2, type: "Switch", name: "SW-2960", layer: "L2 (Data Link)", defaultIp: null, defaultMask: null, ports: 24, status: "active", description: "Bộ chuyển mạch tầng 2, chuyển khung Ethernet dựa trên bảng địa chỉ MAC.", createdAt: "2026-08-20T08:05:00Z", updatedAt: "2026-11-01T08:00:00Z" },
    { id: 3, type: "Router", name: "R1-ISR", layer: "L3 (Network)", defaultIp: "192.168.1.1", defaultMask: "255.255.255.0", ports: 4, status: "active", description: "Bộ định tuyến tầng 3, kết nối các mạng con khác nhau và tra bảng định tuyến IP.", createdAt: "2026-08-20T08:10:00Z", updatedAt: "2026-11-01T08:00:00Z" },
    { id: 4, type: "Hub", name: "HUB-01", layer: "L1 (Physical)", defaultIp: null, defaultMask: null, ports: 8, status: "active", description: "Bộ tập trung tầng 1, khuếch đại và phát quảng bá tín hiệu bit ra mọi cổng.", createdAt: "2026-08-20T08:15:00Z", updatedAt: "2026-11-01T08:00:00Z" },
    { id: 5, type: "Server", name: "SRV-WEB", layer: "L7 (Server)", defaultIp: "10.0.0.100", defaultMask: "255.255.255.0", ports: 2, status: "active", description: "Máy chủ dịch vụ Web/DNS/FTP xử lý yêu cầu từ máy trạm.", createdAt: "2026-08-20T08:20:00Z", updatedAt: "2026-11-01T08:00:00Z" },
    { id: 6, type: "Firewall", name: "FW-ASA", layer: "L3/L4 (Security)", defaultIp: "192.168.1.254", defaultMask: "255.255.255.0", ports: 4, status: "disabled", description: "Tường lửa lọc gói tin theo IP, cổng và trạng thái phiên.", createdAt: "2026-08-20T08:25:00Z", updatedAt: "2026-11-15T08:00:00Z" }
  ],
  protocols: [
    { id: 1, name: "HTTP", port: "80", transport: "TCP", layer: "Application (L7)", description: "Giao thức truyền tải siêu văn bản dùng để tải trang web (không mã hóa).", example: "GET /index.html HTTP/1.1", status: "active" },
    { id: 2, name: "HTTPS", port: "443", transport: "TCP", layer: "Application (L7)", description: "HTTP bảo mật qua TLS/SSL, mã hóa dữ liệu giữa trình duyệt và máy chủ.", example: "TLS Handshake + Encrypted HTTP", status: "active" },
    { id: 3, name: "FTP", port: "21 / 20", transport: "TCP", layer: "Application (L7)", description: "Giao thức truyền tập tin giữa máy khách và máy chủ.", example: "USER admin / RETR report.pdf", status: "active" },
    { id: 4, name: "DNS", port: "53", transport: "UDP/TCP", layer: "Application (L7)", description: "Hệ thống phân giải tên miền sang địa chỉ IP (vd: netwiz.edu.vn -> 10.0.0.100).", example: "Query A netwiz.edu.vn", status: "active" },
    { id: 5, name: "SSH", port: "22", transport: "TCP", layer: "Application (L7)", description: "Đăng nhập và điều khiển thiết bị từ xa có mã hóa an toàn.", example: "ssh admin@192.168.1.1", status: "active" },
    { id: 6, name: "SMTP", port: "25 / 587", transport: "TCP", layer: "Application (L7)", description: "Giao thức gửi thư điện tử từ client hoặc giữa các mail server.", example: "MAIL FROM:<sv@netwiz.edu.vn>", status: "active" },
    { id: 7, name: "DHCP", port: "67 / 68", transport: "UDP", layer: "Application (L7)", description: "Cấp phát tự động địa chỉ IP, Subnet Mask, Default Gateway và DNS cho thiết bị.", example: "Discover -> Offer -> Request -> ACK", status: "active" },
    { id: 8, name: "ICMP", port: "N/A (L3)", transport: "IP", layer: "Network (L3)", description: "Giao thức thông báo lỗi và chẩn đoán kết nối mạng (lệnh ping, traceroute).", example: "Echo Request (Type 8) / Echo Reply (Type 0)", status: "active" }
  ],
  topologies: [
    {
      id: 1, name: "Mạng LAN văn phòng cơ bản", chapterId: 5, authorId: 5, isTemplate: true, protocol: "HTTP", status: "saved",
      description: "Sơ đồ 2 PC nối Switch ra Router và kết nối tới Web Server ở nhánh mạng khác.",
      nodes: [
        { id: "n1", type: "PC", name: "PC-01", ip: "192.168.1.10", mac: "AA:11:22:33:44:01", x: 110, y: 140 },
        { id: "n2", type: "PC", name: "PC-02", ip: "192.168.1.11", mac: "AA:11:22:33:44:02", x: 110, y: 300 },
        { id: "n3", type: "Switch", name: "SW-1", ip: "", mac: "BB:00:00:00:00:01", x: 300, y: 220 },
        { id: "n4", type: "Router", name: "R1", ip: "192.168.1.1", mac: "CC:00:00:00:00:01", x: 490, y: 220 },
        { id: "n5", type: "Server", name: "WEB-SRV", ip: "10.0.0.100", mac: "DD:99:88:77:66:01", x: 680, y: 220 }
      ],
      links: [{ from: "n1", to: "n3" }, { from: "n2", to: "n3" }, { from: "n3", to: "n4" }, { from: "n4", to: "n5" }],
      createdAt: "2026-09-15T10:00:00Z", updatedAt: "2026-11-20T14:00:00Z"
    },
    {
      id: 2, name: "Mạng văn phòng 8 máy + 1 Server", chapterId: 5, authorId: 5, isTemplate: true, protocol: "DNS", status: "saved",
      description: "Mô hình phân nhánh 2 phòng ban dùng Switch kết nối Router trung tâm và Server nội bộ.",
      nodes: [
        { id: "n1", type: "PC", name: "PC-A1", ip: "192.168.10.10", mac: "AA:10:00:00:00:01", x: 90, y: 110 },
        { id: "n2", type: "PC", name: "PC-A2", ip: "192.168.10.11", mac: "AA:10:00:00:00:02", x: 90, y: 220 },
        { id: "n3", type: "Switch", name: "SW-PhongA", ip: "", mac: "BB:10:00:00:00:01", x: 260, y: 165 },
        { id: "n4", type: "Router", name: "R-Core", ip: "192.168.10.1", mac: "CC:10:00:00:00:01", x: 450, y: 220 },
        { id: "n5", type: "Switch", name: "SW-PhongB", ip: "", mac: "BB:20:00:00:00:01", x: 260, y: 320 },
        { id: "n6", type: "PC", name: "PC-B1", ip: "192.168.20.10", mac: "AA:20:00:00:00:01", x: 90, y: 330 },
        { id: "n7", type: "Server", name: "SRV-Files", ip: "172.16.0.10", mac: "DD:16:00:00:00:10", x: 660, y: 220 }
      ],
      links: [{ from: "n1", to: "n3" }, { from: "n2", to: "n3" }, { from: "n3", to: "n4" }, { from: "n6", to: "n5" }, { from: "n5", to: "n4" }, { from: "n4", to: "n7" }],
      createdAt: "2026-09-18T09:00:00Z", updatedAt: "2026-11-22T15:30:00Z"
    },
    {
      id: 3, name: "Mạng Hub quảng bá (So sánh L1 vs L2)", chapterId: 5, authorId: 5, isTemplate: true, protocol: "ICMP", status: "saved",
      description: "Minh họa miền xung đột khi các PC nối chung qua Hub tầng 1.",
      nodes: [
        { id: "n1", type: "PC", name: "PC-01", ip: "192.168.2.10", mac: "AA:02:00:00:00:01", x: 140, y: 140 },
        { id: "n2", type: "PC", name: "PC-02", ip: "192.168.2.11", mac: "AA:02:00:00:00:02", x: 140, y: 300 },
        { id: "n3", type: "Hub", name: "HUB-01", ip: "", mac: "", x: 380, y: 220 },
        { id: "n4", type: "PC", name: "PC-03", ip: "192.168.2.12", mac: "AA:02:00:00:00:03", x: 600, y: 220 }
      ],
      links: [{ from: "n1", to: "n3" }, { from: "n2", to: "n3" }, { from: "n3", to: "n4" }],
      createdAt: "2026-10-02T11:00:00Z", updatedAt: "2026-11-25T10:00:00Z"
    },
    {
      id: 4, name: "Bài thực hành LAN phòng Lab SV1", chapterId: 5, authorId: 1, isTemplate: false, protocol: "HTTPS", status: "draft",
      description: "Bản nháp sơ đồ phòng lab gồm 2 máy trạm nối qua Switch và Router.",
      nodes: [
        { id: "n1", type: "PC", name: "Lab-PC1", ip: "192.168.50.10", mac: "AA:50:00:00:00:01", x: 130, y: 200 },
        { id: "n2", type: "Switch", name: "SW-Lab", ip: "", mac: "BB:50:00:00:00:01", x: 340, y: 200 },
        { id: "n3", type: "Router", name: "R-Lab", ip: "192.168.50.1", mac: "CC:50:00:00:00:01", x: 540, y: 200 }
      ],
      links: [{ from: "n1", to: "n2" }, { from: "n2", to: "n3" }],
      createdAt: "2026-11-28T16:00:00Z", updatedAt: "2026-12-02T18:00:00Z"
    }
  ],
  exercises: [
    { id: 1, chapterId: 4, title: "Tính Network & Broadcast cho 192.168.10.45/26", type: "subnet", difficulty: "Cơ bản", prompt: "Cho địa chỉ IPv4 192.168.10.45 với tiền tố /26. Xác định địa chỉ mạng (Network), địa chỉ quảng bá (Broadcast) và số host hợp lệ.", sampleInput: "192.168.10.45/26", expectedNetwork: "192.168.10.0", expectedBroadcast: "192.168.10.63", expectedHosts: "62", points: 10, status: "active", createdAt: "2026-09-20T08:00:00Z", updatedAt: "2026-11-10T08:00:00Z" },
    { id: 2, chapterId: 4, title: "Chia subnet lớp B: 172.16.45.130/25", type: "subnet", difficulty: "Trung bình", prompt: "Cho địa chỉ 172.16.45.130/25. Hãy xác định Network ID, Broadcast và số lượng thiết bị tối đa có thể gán IP.", sampleInput: "172.16.45.130/25", expectedNetwork: "172.16.45.128", expectedBroadcast: "172.16.45.255", expectedHosts: "126", points: 10, status: "active", createdAt: "2026-09-22T08:00:00Z", updatedAt: "2026-11-12T08:00:00Z" },
    { id: 3, chapterId: 4, title: "Mạng điểm-điểm WAN: 10.10.10.6/30", type: "subnet", difficulty: "Trung bình", prompt: "Tính địa chỉ Network, Broadcast và số host khả dụng cho đường nối Router 10.10.10.6/30.", sampleInput: "10.10.10.6/30", expectedNetwork: "10.10.10.4", expectedBroadcast: "10.10.10.7", expectedHosts: "2", points: 10, status: "active", createdAt: "2026-09-25T08:00:00Z", updatedAt: "2026-11-14T08:00:00Z" },
    { id: 4, chapterId: 2, title: "Xác định cổng và giao thức tầng giao vận", type: "protocol", difficulty: "Cơ bản", prompt: "Khi trình duyệt truy cập https://netwiz.edu.vn, hãy nêu số cổng đích, giao thức tầng giao vận và tầng OSI tương ứng.", sampleInput: "HTTPS", expectedNetwork: "443", expectedBroadcast: "TCP", expectedHosts: "Application", points: 10, status: "active", createdAt: "2026-09-28T08:00:00Z", updatedAt: "2026-11-16T08:00:00Z" },
    { id: 5, chapterId: 1, title: "Mô tả luồng gói tin HTTP đi qua Router", type: "packet-flow", difficulty: "Nâng cao", prompt: "Giải thích header nào thay đổi và header nào giữ nguyên khi gói tin HTTP từ PC-01 đi qua Router R1 tới Web Server.", sampleInput: "HTTP -> Router R1", expectedNetwork: "MAC thay đổi", expectedBroadcast: "IP giữ nguyên", expectedHosts: "TTL giảm 1", points: 15, status: "active", createdAt: "2026-10-01T08:00:00Z", updatedAt: "2026-11-18T08:00:00Z" },
    { id: 6, chapterId: 4, title: "Bài tập mở rộng CIDR /28 cho phòng máy nhỏ", type: "subnet", difficulty: "Nâng cao", prompt: "Tính thông số mạng con chứa IP 192.168.100.35/28 (dự phòng kiểm tra nhanh).", sampleInput: "192.168.100.35/28", expectedNetwork: "192.168.100.32", expectedBroadcast: "192.168.100.47", expectedHosts: "14", points: 10, status: "disabled", createdAt: "2026-10-05T08:00:00Z", updatedAt: "2026-11-20T08:00:00Z" }
  ],
  submissions: [
    { id: 1, exerciseId: 1, studentId: 1, studentName: "Vũ Minh Phương", exerciseTitle: "Tính Network & Broadcast cho 192.168.10.45/26", answerNetwork: "192.168.10.0", answerBroadcast: "192.168.10.63", answerHosts: "62", notes: "Bước nhảy 64, 45 nằm trong khối 0..63 nên Network = .0, Broadcast = .63, host = 2^6 - 2 = 62.", score: 10, status: "passed", feedback: "Chính xác! Trình bày rõ cách tính bước nhảy block size.", createdAt: "2026-11-25T14:20:00Z", updatedAt: "2026-11-26T09:00:00Z" },
    { id: 2, exerciseId: 2, studentId: 1, studentName: "Vũ Minh Phương", exerciseTitle: "Chia subnet lớp B: 172.16.45.130/25", answerNetwork: "172.16.45.128", answerBroadcast: "172.16.45.255", answerHosts: "126", notes: "Mượn 1 bit ở octet cuối nên chia làm 2 mạng con: 0-127 và 128-255.", score: null, status: "pending", feedback: "", createdAt: "2026-12-03T10:15:00Z", updatedAt: "2026-12-03T10:15:00Z" },
    { id: 3, exerciseId: 1, studentId: 2, studentName: "Nguyễn Hoàng Nam", exerciseTitle: "Tính Network & Broadcast cho 192.168.10.45/26", answerNetwork: "192.168.10.0", answerBroadcast: "192.168.10.64", answerHosts: "64", notes: "Em quên trừ 2 địa chỉ mạng và broadcast.", score: 5, status: "failed", feedback: "Lưu ý: Broadcast là 192.168.10.63 (không phải .64) và số host hợp lệ luôn trừ 2.", createdAt: "2026-11-26T15:00:00Z", updatedAt: "2026-11-27T08:30:00Z" },
    { id: 4, exerciseId: 5, studentId: 3, studentName: "Trần Thị Lan Anh", exerciseTitle: "Mô tả luồng gói tin HTTP đi qua Router", answerNetwork: "MAC nguồn/đích đổi mới ở mỗi hop", answerBroadcast: "IP nguồn/đích giữ nguyên", answerHosts: "TTL giảm 1 tại Router", notes: "Router mở gói tới tầng 3 IP để tra bảng định tuyến, giảm TTL, sau đó đóng gói lại khung Ethernet mới với MAC của cổng ra và MAC kế tiếp.", score: 15, status: "passed", feedback: "Xuất sắc, hiểu rất chắc bản chất L2 vs L3 tại Router!", createdAt: "2026-12-01T19:40:00Z", updatedAt: "2026-12-02T10:00:00Z" },
    { id: 5, exerciseId: 3, studentId: 2, studentName: "Nguyễn Hoàng Nam", exerciseTitle: "Mạng điểm-điểm WAN: 10.10.10.6/30", answerNetwork: "10.10.10.4", answerBroadcast: "10.10.10.7", answerHosts: "2", notes: "Bước nhảy 4: 0-3, 4-7. Vậy IP .6 thuộc mạng 10.10.10.4/30.", score: null, status: "pending", feedback: "", createdAt: "2026-12-05T11:20:00Z", updatedAt: "2026-12-05T11:20:00Z" }
  ],
  feedbacks: [
    { id: 1, authorName: "Trần Minh Khoa (Khách)", email: "khoa.tm@gmail.com", topic: "Mô phỏng bắt tay 3 bước TCP (SYN - SYN/ACK - ACK)", category: "Giao thức", detail: "Mong hệ thống bổ sung thêm hoạt ảnh trực quan cho 3-way handshake trước khi gửi HTTP GET.", status: "reviewed", createdAt: "2026-11-18T09:00:00Z" },
    { id: 2, authorName: "Lê Thảo Vy (Khách)", email: "vy.lt@gmail.com", topic: "Tô pô mẫu mạng VLAN nhiều phòng ban", category: "Tô pô mạng", detail: "Có thêm bài mẫu cấu hình 2 VLAN trên Switch 2960 sẽ rất hữu ích cho ôn thi cuối kỳ.", status: "pending", createdAt: "2026-11-29T15:40:00Z" },
    { id: 3, authorName: "Phạm Gia Huy (Khách)", email: "huy.pg@gmail.com", topic: "Bài tập chia VLSM nhiều nhánh", category: "Tính toán Subnet", detail: "Thêm chế độ chia VLSM tự động so sánh với đáp án sinh viên nhập.", status: "pending", createdAt: "2026-12-04T20:10:00Z" }
  ],
  notifications: [
    { id: 1, userId: 1, title: "Bài tập Subnet #1 đã được chấm điểm", message: "TS. Phạm Đức Hùng đã chấm bài tập 192.168.10.45/26 của bạn: 10/10 (Đạt).", type: "success", read: false, createdAt: "2026-11-26T09:05:00Z" },
    { id: 2, userId: 1, title: "Học liệu mới: Mô phỏng gói tin DNS (UDP :53)", message: "Giảng viên vừa cập nhật kịch bản DNS Query trong trang Mô phỏng Luồng Gói Tin.", type: "info", read: false, createdAt: "2026-12-02T14:00:00Z" },
    { id: 3, userId: 5, title: "Có 2 bài nộp mới đang chờ chấm", message: "Vũ Minh Phương và Nguyễn Hoàng Nam vừa nộp bài tập chia subnet Chương 4.", type: "warning", read: false, createdAt: "2026-12-05T11:25:00Z" }
  ],
  aiTutorLogs: [
    { id: 1, userId: 1, feature: "AI Packet Flow Narrator", prompt: "Tại sao khi qua Router R1 địa chỉ MAC đổi còn địa chỉ IP giữ nguyên?", response: "Địa chỉ IP dùng để định danh điểm đầu-cuối (end-to-end) giữa PC-01 và Web Server trên toàn liên mạng. Địa chỉ MAC chỉ có ý nghĩa trong từng chặng LAN cục bộ (hop-by-hop), nên khi Router chuyển gói tin sang nhánh LAN khác, nó phải thay khung Ethernet mới với MAC cổng ra của Router và MAC thiết bị kế tiếp.", confidence: "high", createdAt: "2026-12-02T20:15:00Z" },
    { id: 2, userId: 1, feature: "AI Topology Advisor", prompt: "Gợi ý tô pô cho văn phòng 8 máy tính và 1 server.", response: "Nên dùng 1 Switch 24 cổng nối 8 PC và 1 Server trong cùng LAN (hoặc tách VLAN), kết nối lên 1 Router biên để ra Internet. Dùng Switch thay vì Hub để tránh xung đột miền đụng độ (collision domain).", confidence: "high", createdAt: "2026-12-03T11:00:00Z" }
  ]
};
