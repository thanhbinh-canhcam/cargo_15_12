import { scrollFill } from "./scroll-fill";

export function homeMissionQuote () {
	scrollFill(".section-home-mission-quote [data-fill-lines]", { lineClass: "fill-line section-title-ink-line", splitAlways: true });
}
