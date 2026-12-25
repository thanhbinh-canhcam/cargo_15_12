import { marquee } from "./marquee";

/** Reference strip runs right to left at 100 design px (1920 layout) per second. */
const SPEED = 100;

export function serviceListBrandLogos () {
	marquee(document.querySelector(".section-service-list-brand-logos [data-marquee]"), { speed: SPEED });
}
