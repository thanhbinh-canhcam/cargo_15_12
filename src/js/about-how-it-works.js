import { scrollFill } from "./scroll-fill";
import { servicesScrollSteps } from "./services-scroll";

const ROOT = ".section-about-how-it-works";

export function aboutHowItWorks () {
	const section = document.querySelector(ROOT);
	if (!section) return;
	// Tách dòng cả ở ?qa=1: khoảng cách dòng của tiêu đề đi theo class dòng như site mẫu.
	scrollFill(section.querySelector(".how-it-works-title"), { lineClass: "how-it-works-title-line section-title-ink-line", splitAlways: true });
	// 3 bước nằm chung 1 khung: bấm hoặc nhấn Enter/Space để đổi bước và crossfade ảnh đại diện.
	servicesScrollSteps(section, { steps: ".how-it-works-item", slides: ".how-it-works-slide" });
}
