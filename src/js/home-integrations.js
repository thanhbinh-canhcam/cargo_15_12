import Swiper from "swiper";
import { Autoplay } from "swiper/modules";
import { scrollFill } from "./scroll-fill";

const ROOT = ".section-home-integrations";

/**
 * Integration logo row: loop, autoplay 3.5s, 2/4/6/7 per view as on the
 * reference site. Gutter is the slide padding in integrations.sass (rem based),
 * so no spaceBetween.
 */
function logoSlider (section) {
	if (!section.querySelector(".integrations-slider .swiper")) return;
	new Swiper(`${ROOT} .integrations-slider .swiper`, {
		modules: [Autoplay],
		slidesPerView: 2,
		loop: true,
		speed: 500,
		autoplay: { delay: 3500, disableOnInteraction: false },
		breakpoints: {
			768: { slidesPerView: 4 },
			1024: { slidesPerView: 6 },
			1200: { slidesPerView: 7 },
		},
	});
}

export function homeIntegrations () {
	const section = document.querySelector(ROOT);
	if (!section) return;
	logoSlider(section);
	scrollFill(section.querySelector(".integrations-title"), { lineClass: "integrations-title-line section-title-ink-line", splitAlways: true });
}
