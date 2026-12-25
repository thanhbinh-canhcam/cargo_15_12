import { scrollFill } from "./scroll-fill";

export function homeAwards () {
	scrollFill(".section-home-awards [data-fill-lines]", { lineClass: "fill-line section-title-ink-line", splitAlways: true });
}
