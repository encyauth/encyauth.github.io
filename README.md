# 🇻🇳 Tiếng Việt
## EncyAuth – Trình xác thực 2 bước (2FA / TOTP)

**EncyAuth** là ứng dụng web hiện đại (**PWA**) mã nguồn mở theo giấy phép **MIT**, giúp bạn lưu trữ khóa bí mật (Secret Key) và tạo mã xác thực 2 bước (**2FA / TOTP**) theo thời gian thực với quyền riêng tư tối đa. Được xây dựng dựa trên kiến trúc **Zero-Knowledge** (không lưu vết dữ liệu), toàn bộ thông tin tài khoản và khóa bí mật của bạn sẽ được mã hóa trực tiếp ngay trên trình duyệt bằng **Web Crypto API** trước khi đồng bộ lên đám mây — đảm bảo không một ai (kể cả nhà phát triển hay quản trị viên máy chủ) có thể đọc được dữ liệu.

🌐 **Trải nghiệm bản chính thức:** [https://encyauth.github.io/](https://encyauth.github.io/)  
📦 **Tải gói phát hành mới nhất:** [GitHub Releases](https://github.com/encyauth/encyauth.github.io/releases/latest)  
📖 **Hướng dẫn tự triển khai (Self-Hosted):** [https://encyauth.github.io/deployment-guide.html](https://encyauth.github.io/deployment-guide.html)

---

## ✨ Tính năng nổi bật

- 🔐 **Bảo mật Zero-Knowledge đa lớp:** Mã hóa đầu cuối bằng chuẩn **AES-GCM 256-bit**, dẫn xuất khóa bảo mật từ Mật khẩu chính thông qua thuật toán **PBKDF2** kết hợp cùng **Khóa mã hóa dữ liệu (DEK)**; tự động xóa khóa và đóng các hộp thoại nhạy cảm khỏi bộ nhớ (RAM) khi khóa ứng dụng hoặc không thao tác.
- ⏱ **Sinh mã TOTP chuẩn xác & mượt mà:** Tạo mã xác thực 2 bước theo thời gian thực thông qua thư viện **OTPAuth**, hỗ trợ chu kỳ động (30s, 60s...), thanh đếm ngược siêu mượt và tự động dọn dẹp tác vụ ngầm khi ẩn mã để tiết kiệm RAM và pin.
- 🌍 **Hỗ trợ đa ngôn ngữ:** Tích hợp sẵn 12 gói ngôn ngữ (Tiếng Việt, English, 日本語, ไทย, 한국어, Français, Dansk, 简体中文, ខ្មែរ, ລາວ, हिन्दी, Русский), ghi nhớ ngôn ngữ đã chọn ngay cả khi đăng xuất và hỗ trợ chuyển đổi hoàn toàn ngoại tuyến.
- 📶 **Hoạt động ngoại tuyến 100% (Offline-First):** Lưu trữ đệm (cache) toàn bộ tài nguyên giao diện và gói ngôn ngữ bằng Service Worker kết hợp dữ liệu mã hóa qua Firestore Offline Cache. Bạn có thể xem và lấy mã 2FA mượt mà ngay cả khi mất kết nối mạng hoàn toàn; dữ liệu sẽ tự động đồng bộ khi có mạng trở lại.
- ☁️ **Tự động sao lưu & Đồng bộ đám mây:** Đồng bộ hóa thời gian thực qua Cloud Firestore và tự động tạo bản sao lưu mã hóa đẩy lên Firebase Cloud Storage ngay sau khi thêm hoặc chỉnh sửa tài khoản (hỗ trợ xem, tải về và khôi phục chéo giữa các thiết bị).
- 📱 **Trải nghiệm liền mạch đa nền tảng:** Cài đặt trực tiếp lên màn hình chính trên iOS, Android và máy tính để sử dụng mượt mà như một ứng dụng gốc (native app).
- 🛠 **Tiện ích quản lý thông minh:** Tự động chuẩn hóa định dạng Secret Key (viết hoa, loại bỏ khoảng trắng thừa), sao chép nhanh mã OTP một chạm (có cơ chế dự phòng cho trình duyệt hạn chế quyền), cùng tính năng xuất/nhập tệp sao lưu cục bộ (`EncyAuth_*.json`) có kiểm tra tính hợp lệ của dữ liệu.
- 🛡 **Chống dò mật khẩu (Anti Brute-Force):** Bắt buộc chạy trên môi trường mã hóa (HTTPS / Secure Context), tự động khóa kho lưu trữ và đồng bộ thời gian chờ từ máy chủ thông qua Firestore Security Rules nếu phát hiện nhập sai Mật khẩu chính nhiều lần.

---

## 🛠 Công nghệ sử dụng

- **Giao diện (Frontend):** HTML5, JavaScript (ES6+), Tailwind CSS (cục bộ), Lucide Icons (cục bộ), chính sách bảo mật nội dung Content-Security-Policy (CSP) nghiêm ngặt.
- **Hệ thống (Backend & Cơ sở dữ liệu):** Firebase Authentication (Đăng nhập bằng Google), Cloud Firestore, Firebase Cloud Storage, GitHub Pages / Firebase Hosting.
- **Nền tảng (PWA):** Service Worker (`sw.js`), Web App Manifest (`manifest.json`).
- **Mật mã học & Xác thực:** Web Crypto API (`PBKDF2-SHA256`, `AES-GCM 256-bit`), OTPAuth (`otpauth.umd.min.js`).

---

## 🚀 Tự triển khai trên máy chủ riêng (Self-Hosted)

Bạn hoàn toàn có thể tự lưu trữ và vận hành EncyAuth trên tài khoản GitHub Pages hoặc Firebase cá nhân của mình:

1. Tải gói mã nguồn mới nhất tại **[GitHub Releases](https://github.com/encyauth/encyauth.github.io/releases/latest)**.
2. Làm theo hướng dẫn cấu hình chi tiết từng bước (Firebase Console, API Keys, OAuth 2.0, Firestore & Storage Security Rules, triển khai Hosting) tại **[Hướng dẫn triển khai EncyAuth](https://encyauth.github.io/deployment-guide.html)**.

---

## ⚠️ Lưu ý bảo mật quan trọng

- Hệ thống **TUYỆT ĐỐI KHÔNG** lưu trữ hay gửi *Mật khẩu chính (Master Password)* lên máy chủ.
- Nếu quên Mật khẩu chính, bạn sẽ **mất quyền truy cập vĩnh viễn** vào toàn bộ khóa bí mật 2FA đã mã hóa. Hãy ghi nhớ thật kỹ hoặc lưu giữ mật khẩu này ở một nơi an toàn ngoại tuyến trước khi sử dụng.

---

## 📚 Tài liệu & Liên kết

- ℹ️ **Giới thiệu kiến trúc bảo mật:** [https://encyauth.github.io/about.html](https://encyauth.github.io/about.html)
- 📋 **Lịch sử cập nhật (Changelog):** [https://encyauth.github.io/changelog.html](https://encyauth.github.io/changelog.html)
- ❓ **Câu hỏi thường gặp (FAQ):** [https://encyauth.github.io/faq.html](https://encyauth.github.io/faq.html)
- 🔒 **Chính sách bảo mật & Điều khoản:** [https://encyauth.github.io/policy.html](https://encyauth.github.io/policy.html)
- 👨‍💻 **Tác giả:** [Hoàng Đợi](https://encyauth.github.io/author.html)

---

## 📄 Giấy phép (License)

Dự án được phát hành theo giấy phép mã nguồn mở **[MIT License](LICENSE)**. Bạn được tự do sử dụng, sao chép, chỉnh sửa và tự triển khai theo các điều khoản của giấy phép này.

---

# 🇺🇸 English Overview

## EncyAuth – 2FA / TOTP Authenticator

**EncyAuth** is an open-source (**MIT License**) modern web application (**PWA**) that helps you store secret keys and generate real-time two-factor authentication codes (**2FA / TOTP**) with maximum privacy. Built on a **Zero-Knowledge** architecture, all your account details and secret keys are encrypted directly in your browser using the **Web Crypto API** before syncing to the cloud — ensuring that no one (not even the developer or server administrators) can read your data.

🌐 **Live App:** [https://encyauth.github.io/](https://encyauth.github.io/)  
📦 **Latest Release:** [GitHub Releases](https://github.com/encyauth/encyauth.github.io/releases/latest)  
📖 **Self-Hosting Guide:** [https://encyauth.github.io/deployment-guide.html?lang=en](https://encyauth.github.io/deployment-guide.html?lang=en)

---

## ✨ Key Features

- 🔐 **Multi-Layer Zero-Knowledge Security:** End-to-end encryption using **AES-GCM 256-bit**, deriving encryption keys from your Master Password via **PBKDF2** combined with a **Data Encryption Key (DEK)**; automatically wipes keys and closes sensitive modals from memory (RAM) when locked or inactive.
- ⏱ **Accurate & Smooth TOTP Generation:** Generates real-time 2FA verification codes powered by **OTPAuth**, supporting dynamic periods (30s, 60s, etc.), an ultra-smooth countdown bar, and automatic background task cleanup when hidden to save RAM and battery.
- 🌍 **Multi-Language Support:** Built-in 12 language packs (Tiếng Việt, English, 日本語, ไทย, 한국어, Français, Dansk, 简体中文, ខ្មែរ, ລາວ, हिन्दी, Русский), preserving your selected language even after logging out with 100% offline switching.
- 📶 **100% Offline-First Architecture:** Caches all static assets and locale dictionaries via Service Worker alongside encrypted vault data in Firestore Offline Cache. View and generate 2FA codes seamlessly even without an internet connection, with automatic sync once you are back online.
- ☁️ **Automated Cloud Backup & Sync:** Real-time synchronization via Cloud Firestore and automatic encrypted backup uploads to Firebase Cloud Storage immediately after adding or editing accounts (view, download, and restore across devices).
- 📱 **Seamless Cross-Platform Experience:** Install directly onto the home screen on iOS, Android, and desktop for a smooth, native-like app experience.
- 🛠 **Smart Management Utilities:** Automatic Secret Key normalization (uppercasing and whitespace removal), one-tap OTP copy (with fallback support for restricted browsers), and local encrypted backup export/import (`EncyAuth_*.json`) with schema validation.
- 🛡 **Anti Brute-Force Protection:** Enforces HTTPS / Secure Context execution, automatically locks the vault, and syncs server-side cooldown timers via Firestore Security Rules after multiple failed Master Password attempts.

---

## 🛠 Tech Stack

- **Frontend:** HTML5, JavaScript (ES6+), Tailwind CSS (local), Lucide Icons (local), strict Content-Security-Policy (CSP)
- **Backend & Database:** Firebase Authentication (Google Sign-In), Cloud Firestore, Firebase Cloud Storage, GitHub Pages / Firebase Hosting
- **PWA Platform:** Service Worker (`sw.js`), Web App Manifest (`manifest.json`)
- **Cryptography & OTP:** Web Crypto API (`PBKDF2-SHA256`, `AES-GCM 256-bit`), OTPAuth (`otpauth.umd.min.js`)

---

## 🚀 Self-Hosting on Your Own Server

You can completely self-host and run EncyAuth on your own GitHub Pages or personal Firebase account:

1. Download the latest source package from **[GitHub Releases](https://github.com/encyauth/encyauth.github.io/releases/latest)**.
2. Follow the step-by-step configuration instructions (Firebase Console, API Keys, OAuth 2.0, Firestore & Storage Security Rules, Hosting deployment) in the **[EncyAuth Deployment Guide](https://encyauth.github.io/deployment-guide.html?lang=en)**.

---

## ⚠️ Important Security Notice

- The system **NEVER** stores or transmits your *Master Password* to any server.
- If you forget your Master Password, you will **permanently lose access** to your encrypted 2FA secret keys. Make sure to memorize it carefully or store a backup in a secure offline location before using the app.

---

## 📚 Documentation & Links

- ℹ️ **Security Architecture Overview:** [https://encyauth.github.io/about.html?lang=en](https://encyauth.github.io/about.html?lang=en)
- 📋 **Changelog:** [https://encyauth.github.io/changelog.html?lang=en](https://encyauth.github.io/changelog.html?lang=en)
- ❓ **Frequently Asked Questions (FAQ):** [https://encyauth.github.io/faq.html?lang=en](https://encyauth.github.io/faq.html?lang=en)
- 🔒 **Privacy Policy & Terms:** [https://encyauth.github.io/policy.html?lang=en](https://encyauth.github.io/policy.html?lang=en)
- 👨‍💻 **Author:** [Hoàng Đợi](https://encyauth.github.io/author.html?lang=en)

---

## 📄 License

This project is licensed under the open-source **[MIT License](LICENSE)**. You are free to use, copy, modify, and self-host it under the terms of the MIT License.
