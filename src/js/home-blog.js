import { scrollFill } from "./scroll-fill";

/** Blog heading inks line by line on scroll (shared with the other home headings). */
export function homeBlog () {
	const section = document.querySelector(".section-home-blog");
	if (!section) return;
	scrollFill(section.querySelector(".blog-title"), { lineClass: "blog-title-line section-title-ink-line", splitAlways: true });
}
