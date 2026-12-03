# EncyAuth – Trình xác thực 2 bước

**EncyAuth** là ứng dụng web tiệm cận ứng dụng gốc (PWA) giúp lưu trữ và quản lý mã xác thực 2 bước (2FA/TOTP) an toàn. Ứng dụng áp dụng kiến trúc **Zero-Knowledge**: toàn bộ khóa bí mật (Secret Key) và tên dịch vụ được mã hóa trực tiếp trên thiết bị trước khi đồng bộ lên đám mây, nên không ai — kể cả nhà phát triển — có thể đọc được dữ liệu gốc.

🌐 **Trải nghiệm tại:** [https://encyauth.github.io/](https://encyauth.github.io/)

## ✨ Tính năng nổi bật

- 🔐 **Mã hóa Zero-Knowledge (AES-GCM 256-bit & DEK):** Dữ liệu được mã hóa trên thiết bị thông qua Khóa bảo vệ dữ liệu (DEK) và Mật khẩu chính, chống dò mật khẩu bằng cơ chế khóa tạm thời khi nhập sai nhiều lần.
- 📶 **Hoạt động ngoại tuyến (Offline-first):** Xem mã TOTP, thêm, sửa hoặc xóa tài khoản khi mất mạng; thay đổi tự động đồng bộ khi có kết nối trở lại.
- ☁️ **Sao lưu & đồng bộ đám mây:** Lưu trữ bản mã hóa và quản lý danh sách sao lưu trên Firebase, hỗ trợ tải file JSON hoặc khôi phục qua nhiều thiết bị.
- 🌍 **Hỗ trợ đa ngôn ngữ (12 ngôn ngữ):** Chuyển đổi giao diện trực tiếp qua modal ngôn ngữ, gồm Tiếng Việt (mặc định), English (US), Tiếng Nhật (日本語), Tiếng Thái (ไทย), Tiếng Hàn (한국어), Tiếng Pháp (Français), Tiếng Đan Mạch (Dansk), Tiếng Trung giản thể (简体中文), Tiếng Khmer (ខ្មែរ), Tiếng Lào (ລາວ), Tiếng Hindi (हिन्दी) và Tiếng Nga (Русский).
- 📱 **Cài đặt PWA đa nền tảng:** Thêm trực tiếp vào màn hình chính trên Android, iOS và Desktop với bộ đếm ngược mượt mà và tự dọn tác vụ ngầm để tiết kiệm RAM, pin.
- 🛠 **Công cụ quản lý linh hoạt:** Hỗ trợ mã TOTP chu kỳ động, tìm kiếm không dấu, sao chép nhanh mã 2FA, đổi Mật khẩu chính và xuất/nhập bản sao lưu JSON kèm thông tin phiên bản, thời điểm tạo và số lượng tài khoản.

## 🛠 Công nghệ sử dụng

- **Giao diện (Frontend):** HTML5, JavaScript (ES6+), Tailwind CSS, Lucide Icons, OTPAuth Library
- **Hạ tầng đám mây:** Firebase Authentication (Google Sign-In), Cloud Firestore, Firebase Cloud Storage
- **PWA & lưu trữ cục bộ:** Service Worker, Web App Manifest, IndexedDB / Local Persistence
- **Bảo mật:** Web Crypto API (`PBKDF2` với 800.000 vòng lặp, `AES-GCM` 256-bit)

## ⚠️ Lưu ý bảo mật quan trọng

- Hệ thống **không lưu trữ Mật khẩu chính (Master Password)**.
- Quên Mật khẩu chính đồng nghĩa với **mất vĩnh viễn quyền giải mã** kho dữ liệu hiện tại. Hãy ghi nhớ hoặc lưu giữ Mật khẩu chính ở nơi an toàn trước khi thêm tài khoản.

## 👨‍💻 Tác giả

Phát triển bởi **[Hoàng Đợi](https://encypass.web.app/author)**.
