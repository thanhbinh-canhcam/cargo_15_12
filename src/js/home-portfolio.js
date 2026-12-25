import { scrollFill } from "./scroll-fill";

/** Portfolio heading inks line by line on scroll (shared with the other home headings). */
export function homePortfolio () {
	const section = document.querySelector(".section-home-portfolio");
	if (!section) return;
	scrollFill(section.querySelector(".portfolio-title"), { lineClass: "portfolio-title-line section-title-ink-line", splitAlways: true });
}
