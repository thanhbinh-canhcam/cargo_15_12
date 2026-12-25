import Swiper from "swiper";
import { Autoplay, EffectFade } from "swiper/modules";
import { marquee } from "./marquee";

/** Reference strip runs right to left at 100 design px (1920 layout) per second. */
const SPEED = 100;

function bannerBgSlider () {
	const el = document.querySelector(".section-home-banner .banner-bg-swiper");
	if (!el) return;
	const slides = el.querySelectorAll(".swiper-slide");
	if (!slides.length) return;

	new Swiper(el, {
		modules: [Autoplay, EffectFade],
		slidesPerView: 1,
		loop: slides.length > 1,
		speed: 1000,
		effect: "fade",
		fadeEffect: { crossFade: true },
		allowTouchMove: false,
		...(slides.length > 1 && {
			autoplay: {
				delay: 4500,
				disableOnInteraction: false,
			},
		}),
	});
}

export function homeBanner () {
	bannerBgSlider();
	const track = document.querySelector(".section-home-banner [data-marquee]");
	marquee(track, { speed: SPEED });
}
