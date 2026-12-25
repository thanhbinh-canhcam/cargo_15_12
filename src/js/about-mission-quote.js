import { scrollFill } from "./scroll-fill";

const ROOT = ".section-about-mission-quote";

/** Câu trích dẫn tô màu theo cuộn từng dòng; tách dòng cả ở ?qa=1 vì khoảng cách dòng đi theo class dòng. */
export function aboutMissionQuote () {
	const section = document.querySelector(ROOT);
	if (!section) return;
	scrollFill(section.querySelectorAll(".about-mission-quote-text"), { lineClass: "about-mission-quote-line section-title-ink-line", splitAlways: true });
}
