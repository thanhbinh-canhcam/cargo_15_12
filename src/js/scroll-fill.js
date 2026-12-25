import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { isQaMode } from "./helper";

gsap.registerPlugin(ScrollTrigger, SplitText);

/*==================== Chữ tô màu theo cuộn ====================*/
// Hiệu ứng của site mẫu: chữ mang dải gradient hai màu rộng 200% cắt theo nét chữ
// (sass: .section-title-ink, hoặc gradient riêng của section), kéo nền từ 100% về 0%
// thì nửa đậm hiện ra. Mỗi dòng một ScrollTrigger riêng, mặc định "top center" ->
// "bottom center", scrub 1, power2.inOut.

const DEFAULTS = {
	start: "top center",
	end: "bottom center",
	scrub: 1,
	ease: "power2.inOut",
};

const reducedMotion = "(prefers-reduced-motion: reduce)";

/**
 * Một phần tử (một dòng) tô màu theo cuộn, trigger chính phần tử đó.
 * @param {Element} el
 * @param {{ start?: string, end?: string, scrub?: number|boolean, ease?: string }} [options]
 * @returns {gsap.core.Tween}
 */
export function fillLine (el, options = {}) {
	const { start, end, scrub, ease } = { ...DEFAULTS, ...options };
	return gsap.fromTo(el, { backgroundPositionX: "100%" }, {
		backgroundPositionX: "0%",
		ease,
		duration: 0.5,
		scrollTrigger: { trigger: el, start, end, scrub },
	});
}

/**
 * Khối chữ tô màu dần theo cuộn từng dòng.
 *
 * - `lineClass`: SplitText tách khối thành dòng mang class này (nhiều class cách nhau
 *   bằng dấu cách), tách lại khi đổi bề rộng hoặc font tải xong, mỗi lần tách dựng lại
 *   trigger từng dòng. Khối được tách nhận class `is-split` (sass bỏ gradient của khối,
 *   để dòng mang gradient). Không có `lineClass` thì mỗi phần tử đã là một dòng.
 * - Khối mang `data-line-spec`: dòng đầu nhận `data-spec` đó sau mỗi lần tách.
 * - ?qa=1 giữ trạng thái chưa tô như ảnh site mẫu. `splitAlways` tách dòng cả ở ?qa=1
 *   và khi giảm chuyển động (khoảng cách dòng của section đi theo class dòng); không
 *   bật thì hai trường hợp đó để nguyên khối, không tách.
 * - prefers-reduced-motion hiện sẵn trạng thái đã tô.
 *
 * @param {string|Element|ArrayLike<Element>|null} targets
 * @param {{ lineClass?: string|null, splitAlways?: boolean, start?: string, end?: string, scrub?: number|boolean, ease?: string }} [options]
 */
export function scrollFill (targets, options = {}) {
	const { lineClass = null, splitAlways = false, ...tween } = options;
	const elements = gsap.utils.toArray(targets);
	if (!elements.length) return;
	const qa = isQaMode();
	if (qa && !(lineClass && splitAlways)) return;

	gsap.matchMedia().add({
		motion: "(prefers-reduced-motion: no-preference)",
		reduce: reducedMotion,
	}, (context) => {
		const { reduce } = context.conditions;
		const fill = (lines) => {
			if (qa) return [];
			if (reduce) {
				gsap.set(lines, { backgroundPositionX: "0%" });
				return [];
			}
			return lines.map((line) => fillLine(line, tween));
		};

		const cleanups = elements.map((el) => {
			if (!lineClass || (reduce && !splitAlways)) {
				const tweens = fill([el]);
				return () => tweens.forEach((t) => t.kill());
			}
			const lineSpec = el.getAttribute("data-line-spec");
			let tweens = [];
			const kill = () => {
				tweens.forEach((t) => t.kill());
				tweens = [];
			};
			const split = SplitText.create(el, {
				type: "lines",
				linesClass: lineClass,
				autoSplit: true,
				onSplit (self) {
					kill();
					if (lineSpec && self.lines[0]) self.lines[0].setAttribute("data-spec", lineSpec);
					el.classList.add("is-split");
					tweens = fill(self.lines);
				},
			});
			return () => {
				kill();
				split.revert();
				el.classList.remove("is-split");
			};
		});
		return () => cleanups.forEach((cleanup) => cleanup());
	});
}
