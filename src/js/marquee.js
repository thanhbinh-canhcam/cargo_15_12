import { isQaMode } from "./helper";

/*==================== Dải chạy ngang ====================*/
const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Dải chạy ngang liên tục như site mẫu (mỗi mục tự dịch sang trái, ra khỏi mép
 * trái thì vòng về cuối dải), giữ đúng số mục trong markup thay vì nhân đôi.
 * Tốc độ tính theo px thiết kế 1920 nên đổi theo root như rem.
 * Chạy bằng requestAnimationFrame, dừng khi dải ra khỏi khung nhìn.
 */
export function marquee (track, { speed = 75 } = {}) {
	if (!track || isQaMode() || reducedMotion()) return;
	const origItems = Array.from(track.children);
	if (origItems.length < 2) return;
	const items = [...origItems];
	let layout = null;
	let shift = 0;
	let last = 0;
	let running = false;
	let frame = 0;

	const ensureFill = () => {
		const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
		const maxW = items.reduce((m, el) => Math.max(m, el.offsetWidth), 0);
		let total = items.reduce((sum, el) => sum + el.offsetWidth + gap, 0);
		const minTotal = track.clientWidth + maxW + gap;
		let guard = 0;
		while (total > 0 && total < minTotal && guard < 4) {
			origItems.forEach((orig) => {
				const clone = orig.cloneNode(true);
				clone.setAttribute("aria-hidden", "true");
				track.appendChild(clone);
				items.push(clone);
			});
			total = items.reduce((sum, el) => sum + el.offsetWidth + gap, 0);
			guard++;
		}
	};

	const measure = () => {
		items.forEach((el) => (el.style.transform = ""));
		ensureFill();
		const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
		const lefts = items.map((el) => el.offsetLeft);
		const widths = items.map((el) => el.offsetWidth);
		const total = widths.reduce((sum, w) => sum + w + gap, 0);
		layout = { lefts, widths, total, base: lefts[0] };
	};

	const render = () => {
		const { lefts, widths, total, base } = layout;
		items.forEach((el, i) => {
			let x = lefts[i] - base - shift;
			while (x + widths[i] < -base) x += total;
			el.style.transform = `translate3d(${x - (lefts[i] - base)}px, 0, 0)`;
		});
	};

	const tick = (now) => {
		if (!running) return;
		const dt = last ? Math.min(now - last, 64) / 1000 : 0;
		last = now;
		const rootPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 19.2;
		shift = (shift + speed * (rootPx / 19.2) * dt) % layout.total;
		render();
		frame = requestAnimationFrame(tick);
	};

	const start = () => {
		if (running) return;
		running = true;
		last = 0;
		frame = requestAnimationFrame(tick);
	};
	const stop = () => {
		running = false;
		cancelAnimationFrame(frame);
	};

	measure();
	let resizeTimer = 0;
	window.addEventListener("resize", () => {
		clearTimeout(resizeTimer);
		resizeTimer = setTimeout(() => {
			measure();
			shift = shift % layout.total;
			render();
		}, 150);
	});
	new IntersectionObserver((entries) => {
		entries.forEach((entry) => (entry.isIntersecting ? start() : stop()));
	}).observe(track);
}
