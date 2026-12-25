import { scrollFill } from "./scroll-fill";

const ROOT = ".section-service-list-services-grid";

/**
 * Heading split into its rendered lines, each line filling with ink as it
 * scrolls past the middle of the screen (shared scrollFill helper). The first
 * line carries the spec id from data-line-spec.
 */
export function serviceListServicesGrid () {
	scrollFill(`${ROOT} .services-grid-title`, {
		lineClass: "services-grid-title-line section-title-ink-line",
		splitAlways: true,
	});
}
