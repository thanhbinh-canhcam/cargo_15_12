import { isQaMode } from "./helper";

/*==================== Hiệu ứng dùng chung ====================*/
// - aos-distance: AOS dịch cố định 100px và thu về scale .6. Phần tử đặt data-aos-distance
//   (px thiết kế 1920, hoặc "N%") và/hoặc data-aos-scale; module này đặt biến --aos-distance,
//   --aos-scale cho Effects.sass ghi đè trạng thái đầu của AOS. Chạy cả ở ?qa=1 và
//   prefers-reduced-motion (chỉ đặt biến, AOS như cũ).
// - parallax: như parallax-scroll.js của site mẫu. Section đặt data-parallax-x|y|scale|rotate
//   (px thiết kế 1920) và data-parallax-scrub lên phần tử; module này viết transform của chính phần tử.
//   Tiến độ chạy 0 → 1 trong một màn cuộn, bắt đầu khi đỉnh phần tử tới 80% màn (scrollFrom của site mẫu).
//   ?qa=1 và prefers-reduced-motion: không chạy, phần tử đứng ở vị trí gốc.

const DESIGN_ROOT = 19.2;
const DEFAULT_SCRUB = 0.5;
const START_AT = 0.8;
const SELECTOR = "[data-parallax-x], [data-parallax-y], [data-parallax-scale], [data-parallax-rotate]";

// Mặc định của AOS khi thuộc tính hỏng hoặc chỉ có một trong hai thuộc tính.
const AOS_DISTANCE = "100px";
const AOS_SCALE = "0.6";

const clamp01 = (v) => Math.min(1, Math.max(0, v));
const attr = (el, name) => {
	const v = parseFloat(el.getAttribute(`data-parallax-${name}`));
	return Number.isFinite(v) ? v : null;
};

// px thiết kế đổi theo root như rem (1rem = 19.2px ở 1920); "N%" giữ nguyên.
const toDistance = (raw) => {
	const v = String(raw ?? "").trim();
	if (/^-?\d*\.?\d+%$/.test(v)) return v;
	const n = parseFloat(v);
	return /^-?\d*\.?\d+(px)?$/.test(v) && Number.isFinite(n) ? `${n / DESIGN_ROOT}rem` : AOS_DISTANCE;
};
const toScale = (raw) => {
	const n = parseFloat(raw);
	return Number.isFinite(n) && n >= 0 ? String(n) : AOS_SCALE;
};

function aosDistance() {
	const nodes = [...document.querySelectorAll("[data-aos-distance], [data-aos-scale]")];
	if (!nodes.length) return;
	for (const el of nodes) {
		el.style.setProperty("--aos-distance", toDistance(el.getAttribute("data-aos-distance")));
		el.style.setProperty("--aos-scale", toScale(el.getAttribute("data-aos-scale")));
	}
	if (isQaMode()) return;
	// AOS thêm aos-animate cho phần tử trong màn đầu lúc DOMContentLoaded, trước khối ready này,
	// nên chuyển động đã bắt đầu từ 100px. Chạy lại từ trạng thái đầu mới: tắt transition, bỏ
	// class, ép tính style, rồi trả transition và class để AOS chuyển từ khoảng dịch đúng.
	const started = nodes.filter((el) => el.classList.contains("aos-animate"));
	if (!started.length) return;
	for (const el of started) {
		el.style.transition = "none";
		el.classList.remove("aos-animate");
	}
	void document.body.offsetHeight;
	for (const el of started) {
		el.style.transition = "";
		el.classList.add("aos-animate");
	}
}

function parallax() {
	const nodes = [...document.querySelectorAll(SELECTOR)];
	if (!nodes.length) return;
	const items = nodes.map((el) => {
		const scrub = attr(el, "scrub");
		return {
			el,
			x: attr(el, "x"),
			y: attr(el, "y"),
			scale: attr(el, "scale"),
			rotate: attr(el, "rotate"),
			step: 1 / ((scrub && scrub > 0 ? scrub : DEFAULT_SCRUB) * 60),
			top: 0,
			current: 0,
		};
	});
	let unit = 1;
	let raf = 0;

	// Đỉnh phần tử trên trang đo khi chưa có transform của hiệu ứng.
	const measure = () => {
		unit = (parseFloat(getComputedStyle(document.documentElement).fontSize) || DESIGN_ROOT) / DESIGN_ROOT;
		for (const it of items) {
			const prev = it.el.style.transform;
			it.el.style.transform = "";
			it.top = it.el.getBoundingClientRect().top + window.scrollY;
			it.el.style.transform = prev;
		}
	};
	// Như parallax-scroll.js: scrollFrom = max(0, đỉnh − 0.8 màn), scrollTo = scrollFrom + một màn;
	// phần tử trong màn đầu bắt đầu từ 0 lúc tải.
	const progress = (it) =>
		clamp01((window.scrollY - Math.max(0, it.top - window.innerHeight * START_AT)) / window.innerHeight);
	const apply = (it) => {
		const p = it.current;
		const parts = [];
		if (it.x !== null || it.y !== null) parts.push(`translate3d(${p * (it.x || 0) * unit}px, ${p * (it.y || 0) * unit}px, 0)`);
		if (it.scale !== null) parts.push(`scale(${1 + p * (it.scale - 1)})`);
		if (it.rotate !== null) parts.push(`rotate(${p * it.rotate}deg)`);
		it.el.style.transform = parts.join(" ");
	};
	const tick = () => {
		let moving = false;
		for (const it of items) {
			const target = progress(it);
			const diff = target - it.current;
			it.current = Math.abs(diff) < 0.0005 ? target : it.current + diff * it.step;
			if (it.current !== target) moving = true;
			apply(it);
		}
		raf = moving ? requestAnimationFrame(tick) : 0;
	};
	const wake = () => {
		if (!raf) raf = requestAnimationFrame(tick);
	};

	measure();
	for (const it of items) {
		it.current = progress(it);
		apply(it);
	}
	window.addEventListener("scroll", wake, { passive: true });
	window.addEventListener("resize", () => {
		measure();
		wake();
	});
	window.addEventListener("load", () => {
		measure();
		wake();
	});
}

export function effects() {
	aosDistance();
	if (isQaMode() || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
	parallax();
}
