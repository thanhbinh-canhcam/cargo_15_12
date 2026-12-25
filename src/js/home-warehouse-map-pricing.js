import { scrollFill } from "./scroll-fill";

/**
 * Warehouse map and pricing: both headings ink line by line on scroll. Markers
 * pulse and show their city on hover in CSS (warehouse-map-pricing.sass).
 */
export function homeWarehouseMapPricing () {
	const section = document.querySelector(".section-home-warehouse-map-pricing");
	if (!section) return;
	scrollFill(section.querySelectorAll(".wmp-map-title, .wmp-pricing-title"), { lineClass: "wmp-title-line section-title-ink-line", splitAlways: true });
}
