import Swiper from "swiper";
import { scrollFill } from "./scroll-fill";

const ROOT = ".section-about-team";

/**
 * Carousel thành viên (.pxl-team-carousel của site mẫu): 1.3 / 2.3 / 3 / 4 thẻ theo mốc, loop.
 * Site mẫu đo được 3.3 thẻ ở 1440 và 4 thẻ ở 1920 dù options chỉ ghi 1200: 4, nên thêm hai mốc
 * 1400 (3.3) và 1600 (4) theo thang mốc xl/xxl của theme site mẫu.
 * Khoảng cách 24px giữa thẻ là padding phải của slide (rem) bù bằng margin âm của .swiper trong team.sass,
 * nên không dùng spaceBetween.
 */
function teamSlider () {
	if (!document.querySelector(`${ROOT} .team-slider .swiper`)) return;
	new Swiper(`${ROOT} .team-slider .swiper`, {
		slidesPerView: 1.3,
		loop: true,
		speed: 500,
		breakpoints: {
			768: { slidesPerView: 2.3 },
			1024: { slidesPerView: 3 },
			1200: { slidesPerView: 4 },
			1400: { slidesPerView: 3.3 },
			1600: { slidesPerView: 4 },
		},
	});
}

export function aboutTeam () {
	const section = document.querySelector(ROOT);
	if (!section) return;
	teamSlider();
	scrollFill(section.querySelector(".team-title"), { lineClass: "team-title-line section-title-ink-line", splitAlways: true });
}
