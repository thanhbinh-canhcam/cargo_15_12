import { scrollFill } from "./scroll-fill";

/** Khối chữ [data-fill-lines] tô màu theo cuộn từng dòng (dòng mang class fill-line, tách cả ở ?qa=1). */
export function homeServices () {
	scrollFill(".section-home-services [data-fill-lines]", { lineClass: "fill-line section-title-ink-line", splitAlways: true });
}
