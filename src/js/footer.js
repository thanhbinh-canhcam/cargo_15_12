import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { isQaMode, scrollToTarget } from "./helper";
import { niceSelect } from "./nice-select";

gsap.registerPlugin(ScrollTrigger);

/*==================== Footer ====================*/
const ROOT = ".footer";
const REDUCED = "(prefers-reduced-motion: reduce)";

/** Hai tab của form liên hệ: đổi pane, đổi nền khối tab (bên trái hay phải đang chọn). */
function tabs() {
	const $root = $(`${ROOT} .footer-tabs`);
	if (!$root.length) return;
	const select = ($tab) => {
		const $titles = $root.find(".footer-tab-title");
		const index = $titles.index($tab);
		$titles.removeClass("is-active").attr("aria-selected", "false");
		$tab.addClass("is-active").attr("aria-selected", "true");
		$root.find(".footer-tab-pane").removeClass("is-active").eq(index).addClass("is-active");
		$root.toggleClass("is-alt", index > 0);
	};
	$root.on("click", ".footer-tab-title", function () {
		select($(this));
	});
	$root.on("keydown", ".footer-tab-title", function (e) {
		if (e.key !== "Enter" && e.key !== " ") return;
		e.preventDefault();
		select($(this));
	});
}

/** Tiêu đề "Count On Us For Answers": mỗi dòng một ScrollTrigger tô sáng dần như site mẫu (scrub 1). */
function titleFill() {
	const lines = gsap.utils.toArray(`${ROOT} .footer-contact-title-line`);
	if (!lines.length || isQaMode()) return;
	const mm = gsap.matchMedia();
	mm.add({ motion: `not ${REDUCED}`, reduced: REDUCED }, (ctx) => {
		if (ctx.conditions.reduced) {
			gsap.set(lines, { backgroundPositionX: "0%" });
			return;
		}
		lines.forEach((line) => {
			gsap.fromTo(line, { backgroundPositionX: "100%" }, {
				backgroundPositionX: "0%",
				ease: "power2.inOut",
				scrollTrigger: { trigger: line, start: "top center", end: "bottom center", scrub: 1 },
			});
		});
	});
}

/** Nút về đầu trang: hiện khi cuộn quá một màn, vòng tiến độ theo % cuộn trang. */
function scrollTop() {
	const button = document.querySelector(`${ROOT} .button-to-top`);
	if (!button) return;
	let ticking = false;
	const update = () => {
		ticking = false;
		const y = window.scrollY;
		const max = document.documentElement.scrollHeight - window.innerHeight;
		button.classList.toggle("is-shown", y > window.innerHeight);
		button.style.setProperty("--scroll-progress", String(max > 0 ? Math.min(1, y / max) : 0));
	};
	const request = () => {
		if (ticking) return;
		ticking = true;
		requestAnimationFrame(update);
	};
	window.addEventListener("scroll", request, { passive: true });
	window.addEventListener("resize", request);
	update();
}

/** "Back to Top" ở dòng cuối footer. */
function backToTop() {
	$(document).on("click", `${ROOT} .footer-to-top`, (e) => {
		e.preventDefault();
		scrollToTarget(0);
	});
}

export const footer = {
	init () {
		tabs();
		niceSelect(ROOT);
		titleFill();
		scrollTop();
		backToTop();
	},
};
