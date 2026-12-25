import { marquee } from "./marquee";

/** Dải logo đối tác chạy ngang liên tục (site mẫu 100 px thiết kế 1920 mỗi giây), dùng helper marquee chung. */
const SPEED = 100;

export function aboutBrandLogos () {
	marquee(document.querySelector(".section-about-brand-logos [data-marquee]"), { speed: SPEED });
}
