import Swiper from "swiper";
import { EffectFade, Navigation } from "swiper/modules";
import { scrollFill } from "./scroll-fill";

const ROOT = ".section-home-testimonials";

/**
 * Two Swipers as on the reference site: the quote card (slide, no loop, prev /
 * next arrows) drives the client panel on the left (logo, avatar, name; fade,
 * loop). The panel follows the quote by real index, so it always shows the
 * client of the visible quote.
 */
function testimonialSliders (section) {
	if (!section.querySelector(".testimonials-main")) return;
	const thumbs = new Swiper(`${ROOT} .testimonials-thumbs`, {
		modules: [EffectFade],
		slidesPerView: 1,
		loop: true,
		speed: 500,
		effect: "fade",
		fadeEffect: { crossFade: true },
		allowTouchMove: false,
	});
	new Swiper(`${ROOT} .testimonials-main`, {
		modules: [Navigation],
		slidesPerView: 1,
		loop: false,
		speed: 500,
		navigation: { prevEl: `${ROOT} .testimonials-prev`, nextEl: `${ROOT} .testimonials-next` },
		on: {
			slideChange (swiper) {
				thumbs.slideToLoop(swiper.realIndex);
			},
		},
	});
}

export function homeTestimonials () {
	const section = document.querySelector(ROOT);
	if (!section) return;
	testimonialSliders(section);
	scrollFill(section.querySelector(".testimonials-title"), { lineClass: "testimonials-title-line section-title-ink-line", splitAlways: true });
}
