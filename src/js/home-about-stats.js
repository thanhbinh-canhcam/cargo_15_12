import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { canvasSphere } from "./canvas-sphere";
import { isQaMode } from "./helper";
import { scrollFill } from "./scroll-fill";

gsap.registerPlugin(ScrollTrigger);

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Số đếm từ 1 lên số trong chữ khi đỉnh số chạm 90% màn, power3.out trong 3.5s, một lần. */
function counters (section) {
	if (isQaMode() || reducedMotion()) return;
	section.querySelectorAll(".about-counter").forEach((el) => {
		const end = parseInt(el.textContent, 10);
		if (!end) return;
		const state = { value: 1 };
		el.textContent = "1";
		gsap.to(state, {
			value: end,
			duration: 3.5,
			ease: "power3.out",
			scrollTrigger: { trigger: el, start: "top 90%", once: true },
			onUpdate: () => (el.textContent = String(Math.round(state.value))),
		});
	});
}

export function homeAboutStats () {
	const section = document.querySelector(".section-home-about-stats");
	if (!section) return;
	canvasSphere(section.querySelector(".about-sphere-canvas"), {
		color: 0x1d55a0,
		emissiveIntensity: 0.45,
		ambient: 0.75,
		speed: 0.003,
	});
	counters(section);
	scrollFill(".section-home-about-stats [data-fill-lines]", { lineClass: "fill-line section-title-ink-line", splitAlways: true });
}
