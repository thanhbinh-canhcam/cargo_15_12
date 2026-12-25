import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { canvasSphere } from "./canvas-sphere";
import { isQaMode } from "./helper";

gsap.registerPlugin(ScrollTrigger);

const ROOT = ".section-about-about-intro";

/**
 * Số 10 và 99 đếm từ 1 lên khi đỉnh số chạm 90% màn, như tween textContent
 * của site mẫu (3.5s, power3.out), một lần. ?qa=1 và reduced motion giữ số cuối.
 */
function counters (section) {
	if (isQaMode()) return;
	gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
		section.querySelectorAll(".about-intro-stat-value").forEach((el) => {
			gsap.from(el, {
				textContent: 1,
				duration: 3.5,
				ease: "power3.out",
				snap: { textContent: 1 },
				scrollTrigger: { trigger: el, start: "top 90%", toggleActions: "play none none none" },
			});
		});
	});
}

export function aboutAboutIntro () {
	const section = document.querySelector(ROOT);
	if (!section) return;
	canvasSphere(section.querySelector(".about-intro-sphere"), {
		color: 0x1d55a0,
		emissiveIntensity: 0.45,
		ambient: 0.75,
		speed: 0.003,
	});
	counters(section);
}
