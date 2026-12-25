import { scrollFill } from "./scroll-fill";

const ROOT = ".section-about-awards";

export function aboutAwards () {
	const section = document.querySelector(ROOT);
	if (!section) return;
	scrollFill(section.querySelectorAll(".about-awards-title, .awards-title"), { lineClass: "about-awards-title-line section-title-ink-line", splitAlways: true });
}
