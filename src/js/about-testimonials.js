import Swiper from "swiper";
import { EffectFade, Navigation } from "swiper/modules";
import { scrollFill } from "./scroll-fill";

const ROOT = ".section-about-testimonials";

/**
 * Hai slider như site mẫu: thumbs bên trái (logo, avatar, tên; fade, loop) và trích dẫn bên phải
 * (trượt, không loop, mũi tên trái/phải). Đổi slide trích dẫn thì thumbs theo cùng chỉ số.
 */
function testimonialSliders () {
	const thumbsEl = document.querySelector(`${ROOT} .testimonials-thumbs`);
	const mainEl = document.querySelector(`${ROOT} .testimonials-main`);
	if (!thumbsEl || !mainEl) return;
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
		navigation: {
			prevEl: `${ROOT} .testimonials-prev`,
			nextEl: `${ROOT} .testimonials-next`,
		},
		on: {
			slideChange (swiper) {
				thumbs.slideToLoop(swiper.activeIndex);
			},
		},
	});
}

export function aboutTestimonials () {
	const section = document.querySelector(ROOT);
	if (!section) return;
	testimonialSliders();
	scrollFill(section.querySelector(".testimonials-title"), { lineClass: "testimonials-title-line section-title-ink-line", splitAlways: true });
}
