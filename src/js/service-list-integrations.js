import Swiper from "swiper";
import { scrollFill } from "./scroll-fill";

const ROOT = ".section-service-list-integrations";

/**
 * Integration logo row. Gutter between boxes is the slide padding in
 * integrations.sass (rem based), so no spaceBetween here.
 */
function logoSlider (section) {
	const el = section.querySelector(".integrations-slider .swiper");
	if (!el) return;
	new Swiper(`${ROOT} .integrations-slider .swiper`, {
		slidesPerView: 2,
		loop: true,
		speed: 500,
		breakpoints: {
			768: { slidesPerView: 4 },
			1024: { slidesPerView: 6 },
			1200: { slidesPerView: 7 },
		},
	});
}

export function serviceListIntegrations () {
	const section = document.querySelector(ROOT);
	if (!section) return;
	logoSlider(section);
	scrollFill(section.querySelector(".integrations-title"), { lineClass: "integrations-title-line section-title-ink-line", splitAlways: true });
}
