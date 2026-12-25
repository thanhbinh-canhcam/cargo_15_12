# Hướng dẫn cấu trúc Workspace & Đồng bộ UI (Frontend → Backend WordPress)

Tài liệu dành cho AI (Antigravity) trong các phiên làm việc tiếp theo để nắm nhanh kiến trúc dự án **Deksair Cargo**, vị trí source Frontend/Backend và quy trình đồng bộ UI chuẩn xác.

---

## 1. Vị trí 2 thư mục trong Workspace

| Vai trò | Đường dẫn tuyệt đối | Tech Stack |
|---|---|---|
| **Frontend (FE)** | `D:\datamain\CanhCam\Rã FE - Canhcam\fe-theme-deksair-cargo` | Pug, SASS (`.sass`), Tailwind CSS (`tailwind.config.js`), ESBuild (`esbuild.js`) |
| **Backend WordPress (WP)** | `D:\datamain\Local_Sites_D\deksair-cargo\app\public\wp-content\themes\canhcamtheme` | WordPress Theme (`*.php`, `template-parts/`, `modules/`, `inc/`, `acf-json/`, `styles/`, `scripts/`) |

- **Local FE Preview URL:** `http://localhost:7979/` (chạy bằng `npm start` hoặc `npm run serve`).
- **Quy chuẩn code FE:** Luôn đọc `docs/code-standards.md` và `tailwind.config.js` trước khi sửa `.pug` / `.sass`.

---

## 2. Cơ chế đồng bộ tự động CSS & JS (`npm run wp`)

Repo FE đã cấu hình sẵn script `cli/sync-wp.js` kết hợp với `config-wp.json` (git-ignored):

```json
{
	"themeDir": "D:/datamain/Local_Sites_D/deksair-cargo/app/public/wp-content/themes/canhcamtheme",
	"mappings": [
		{ "from": "dist/css", "to": "styles", "ext": [".css", ".map"] },
		{ "from": "dist/js", "to": "scripts", "ext": [".js", ".map"] }
	]
}
```

### Các lệnh thường dùng tại `fe-theme-deksair-cargo`
- `npm run wp`: Build production (`npm run build`) **và** đồng bộ `dist/css` → `styles/`, `dist/js` → `scripts/` của `canhcamtheme`.
- `npm run wp:push`: Chỉ copy từ `dist/` sang `canhcamtheme` (khi đã build sẵn).
- `npm run wp:watch`: Theo dõi `dist/` và tự copy khi có thay đổi.
- `npm run build`: Chỉ build ra `dist/` ở FE.

> **Lưu ý quan trọng:** `cli/sync-wp.js` **chỉ ghi đè file trùng tên** (`core.min.css`, `main.min.css`, `core.min.js`, `main.min.js`, `.map`) và **không xóa** các file riêng của WordPress (`styles/admin.css`, `styles/comment.css`, `scripts/*-bridge.js`).

### Đồng bộ Asset tĩnh (SVG / Hình ảnh)
- `npm run wp` **không** copy ảnh từ `dist/img/` sang `canhcamtheme/img/`.
- Nếu có sửa hoặc thêm SVG/ảnh ở FE (ví dụ `src/assets/img/global/header/header-frame.svg`), sau khi build phải copy thủ công sang `canhcamtheme/img/...` tương ứng.
- Kiểm tra thêm `header.php` ở WP: `opt_header_frame_bg` (Theme Options) nếu đang gán ảnh cũ trong DB sẽ ghi đè `fallback_url` (`img/global/header/header-frame.svg`).

---

## 3. Bảng Mapping Frontend (`.pug` / `.sass`) ↔ Backend WordPress (`.php`)

> **Nguyên tắc cốt lõi:** Nếu chỉ sửa `.sass` hoặc `.js`, chạy `npm run wp` là đủ. Nhưng nếu sửa **cấu trúc HTML hoặc class Tailwind inline** trong `.pug` (như `bg-*`, `text-*`, `border-*`, `is-light`), **bắt buộc phải cập nhật tương ứng vào file `.php` ở `canhcamtheme`**.

| Nhóm / Trang | Frontend (`src/components/...`) | Backend WP (`canhcamtheme/...`) |
|---|---|---|
| **Global Header / Footer** | `global/Header/Header.pug`, `Footer/Footer.pug` | `header.php`, `footer.php` |
| **Banner trang con** | `modules/{page}/banner/banner.pug` | `modules/common/banner.php` |
| **Services (Home & Grid)** | `modules/home/services/services.pug`<br>`modules/service-list/services-grid/services-grid.pug` | `template-parts/shared/section-services.php`<br>`template-parts/cards/card-service.php` |
| **Brand Logos** | `modules/{home,about,service-list}/brand-logos/` | `template-parts/shared/section-brand-logos.php` |
| **Mission Quote** | `modules/{home,about}/mission-quote/` | `template-parts/shared/section-mission-quote.php` |
| **How It Works** | `modules/{home,about}/how-it-works/` | `template-parts/shared/section-how-it-works.php` |
| **Awards** | `modules/{home,about}/awards/` | `template-parts/shared/section-awards.php` |
| **Integrations** | `modules/{home,service-list}/integrations/` | `template-parts/shared/section-integrations.php` |
| **Testimonials** | `modules/{home,about}/testimonials/` | `template-parts/shared/section-testimonials.php` |
| **Home Sections riêng** | `modules/home/banner/`, `about-stats/`, `portfolio/`, `warehouse-map-pricing/`, `blog/` | `template-parts/home/section-home-banner.php`, `section-home-about-stats.php`, `section-home-portfolio.php`, `section-home-warehouse-map-pricing.php`, `section-home-blog.php` |
| **About riêng** | `modules/about/about-intro/`, `team/` | `template-parts/about/section-about-intro.php`, `section-team.php` |
| **Service List & Detail** | `modules/service-list/`, `modules/service-detail/service-detail-content/` | `template-parts/service-list/content-service-list.php`<br>`template-parts/service-detail/section-service-detail-content.php` |
| **News List & Detail** | `modules/news-list/blog-list/`<br>`modules/news-detail/post-content/` | `template-parts/news-list/section-blog-list.php`<br>`template-parts/news-detail/section-post-content.php`<br>`template-parts/cards/card-news.php` |
| **Career List & Detail** | `modules/career-list/job-list/`<br>`modules/career-detail/job-content/` | `template-parts/career-list/section-job-list.php`<br>`template-parts/cards/card-career.php`<br>`template-parts/career-detail/section-job-content.php` |
| **Contact** | `modules/contact/contact-form/` | `template-parts/contact/section-contact-form.php` |

---

## 4. Quy trình chuẩn khi sửa UI & đồng bộ sang Backend

1. **Chỉnh sửa ở Frontend (`fe-theme-deksair-cargo`):**
   - Sửa `.sass`, `.pug`, hoặc `.js` theo yêu cầu.
   - Chạy `npm run wp` để build và đẩy `styles/` + `scripts/` sang `canhcamtheme`.
   - Kiểm tra trực quan trên `http://localhost:7979/` (nhớ hard-reload để tránh cache).
2. **Đồng bộ HTML/Class sang Backend (`canhcamtheme`):**
   - Đối chiếu các thay đổi class/markup trong `.pug` vừa sửa sang các file `.php` tương ứng theo bảng mục 3.
   - Nếu có sửa ảnh/SVG ở `src/assets/img/`, copy sang `canhcamtheme/img/`.
3. **Kiểm tra cú pháp PHP:**
   - Chạy `php -l` cho tất cả file `.php` vừa chỉnh sửa để đảm bảo không lỗi cú pháp trước khi kết thúc.

---

## 5. Các điểm kỹ thuật đặc thù cần lưu ý (Tránh lặp lại lỗi cũ)

1. **Hệ thống màu Light/Silver & Hoa văn (`tailwind.config.js`, `_theme-patterns.sass`):**
   - Màu chủ đạo logo là `#1D55A0` (`primary-4` / `brand-blue`), tiêu đề đậm `#0B1F3A` (`brand-navy`), chữ nội dung đậm `#0F172A` (`brand-ink`), chữ phụ `#475569` (`brand-ink-muted`), nền bạc `#F8FAFC` / `#EEF3F9` / `#E2E8F0` (`brand-silver-*`).
   - Hoa văn nền dùng `.bg-pattern-light`, `.bg-pattern-silver`, `.bg-pattern-flight` trong `src/components/_core/_theme-patterns.sass` (đường bay `no-repeat` cỡ lớn + lưới chấm thưa `44px`).
2. **Tiêu đề cuộn `.section-title-ink` (`ScrollFill.sass`):**
   - Mặc định tô màu chữ tối (`#0B1F3A`). Chỉ gắn thêm class `.is-light` khi tiêu đề nằm trên nền ảnh/video tối (ví dụ `mission-quote` trong `section-mission-quote.php`).
3. **CSS bài viết dùng chung (`.ndpc-content, .cdj-main`):**
   - `src/components/modules/news-detail/post-content/post-content.sass` định nghĩa style typography chung cho cả **Chi tiết bài viết** (`.ndpc-content`) và **Chi tiết tuyển dụng** (`.cdj-main`). Khi sửa màu chữ `p`, `li`, `strong`, `a` trong khối nội dung chi tiết, phải kiểm tra cả 2 trang này.
4. **GSAP Inline Style trong `src/js/services-scroll.js`:**
   - Icon `.hiw-step-icon` / `.how-it-works-icon` được GSAP animate trực tiếp `style="color: ..."` (`rgb(148, 163, 184)` → `rgb(29, 85, 160)`). Đổi màu ở SASS không đủ nếu không cập nhật trong `services-scroll.js`.
5. **Marquee (`src/js/marquee.js` + `brand-logos.sass`):**
   - Không gắn `transition-all` hoặc `transition: transform` lên thẻ con trong marquee (`.brand-item`, `.brand-logos-item`, `.about-brand-logos-item`), vì `marquee.js` ghi đè `transform: translate3d(...)` ở 60fps; CSS transition sẽ làm thẻ trượt ngược đè lên thẻ khác khi wrap vòng lặp.
6. **Lozad ghi đè `opacity` trên ảnh nền:**
   - Khi ảnh nền `<img>` gắn `lozad` trực tiếp (như `.how-it-works-bg` trên trang About), rule `data-loaded="true"` sẽ ép `opacity: 1` đè lên utility `opacity-[...]`. Cần đặt `opacity: ... !important` trực tiếp trong `.sass` hoặc bọc `<img>` trong một `<div>`.
