import { scrollFill } from "./scroll-fill";
import { servicesScrollSteps } from "./services-scroll";

const ROOT = ".section-home-how-it-works";

export function homeHowItWorks () {
	const section = document.querySelector(ROOT);
	if (!section) return;
	// 3 bước nằm chung 1 khung: bấm hoặc nhấn Enter/Space để đổi bước và crossfade ảnh đại diện.
	servicesScrollSteps(section, { steps: ".hiw-step", slides: ".hiw-slide" });
	scrollFill(section.querySelector(".hiw-title"), { lineClass: "hiw-title-line section-title-ink-line", splitAlways: true });
}
