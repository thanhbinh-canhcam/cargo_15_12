import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { isQaMode } from "./helper";
import { fillLine } from "./scroll-fill";

gsap.registerPlugin(ScrollTrigger);

/**
 * Khối quy trình 3 bước (widget pxl_services_scroll của site mẫu, hàm apexus_services_scroll).
 * Trang chủ và trang giới thiệu dùng cùng widget nên cùng module này; section chỉ truyền bộ chọn.
 */

const DESKTOP = "(min-width: 1200px)";
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

/**
 * Quãng ghim, px thiết kế 1920. Site mẫu tính barHeight − (rowHeight/2 + lastItemHeight/2) + 202
 * (data-offset-fix rỗng); đo bằng cuộn wheel ra 435px ở cả trang chủ lẫn trang giới thiệu, 1920 và 1440.
 */
const PIN_DISTANCE = 435;
/** Rãnh khuyết bên ảnh dịch xuống trong cùng quãng ghim (svg-scroll y: 300 của site mẫu). */
const NOTCH_SHIFT = 300;

/** Px thiết kế 1920 đổi theo root (1rem = 19.2px ở 1920), như mọi kích thước rem của bản dựng. */
const designPx = (value) => value * parseFloat(getComputedStyle(document.documentElement).fontSize) / 19.2;

/**
 * Dưới xl: bấm một bước thì bước đó bật.
 *
 * Site mẫu dưới 1200px gắn click lên từng bước: bước được bấm nhận lớp `active`, ảnh cùng thứ tự
 * nhận `active`, các bước, ảnh khác bỏ lớp. Màu chữ, số thứ tự và crossfade ảnh do CSS của section
 * chuyển theo lớp này. Bản dựng thêm bàn phím: mỗi bước là role="button" tabindex="0" trong pug,
 * Enter hoặc Space chọn như bấm, aria-pressed theo bước bật. Từ xl khối bước này ẩn (servicesScrollPin
 * lo phần desktop), nên listener gắn ở mọi mốc mà không đụng desktop. Trạng thái đầu (bước 1 bật)
 * đặt sẵn trong pug, ?qa=1 giữ nguyên.
 *
 * @param {Element|null} section gốc section
 * @param {{ steps: string, slides: string }} selectors bộ chọn bước và ảnh, tính trong section
 */
export function servicesScrollSteps (section, { steps, slides }) {
	if (!section) return;
	const stepEls = [...section.querySelectorAll(steps)];
	const slideEls = [...section.querySelectorAll(slides)];
	if (!stepEls.length) return;

	const setActive = (index) => {
		stepEls.forEach((el, i) => {
			el.classList.toggle("active", i === index);
			el.setAttribute("aria-pressed", String(i === index));
		});
		slideEls.forEach((el, i) => el.classList.toggle("active", i === index));
	};

	stepEls.forEach((el, i) => {
		el.addEventListener("click", () => setActive(i));
		el.addEventListener("keydown", (event) => {
			if (event.key !== "Enter" && event.key !== " ") return;
			// Space mặc định cuộn trang: chặn để chỉ chọn bước, như nút thật.
			event.preventDefault();
			setActive(i);
		});
	});
}

/**
 * @typedef {object} ServicesScrollPinSelectors bộ chọn tính trong section
 * @property {string} row hàng ghim (cột bước + cột ảnh), cha trực tiếp của nó nhận khoảng đệm khi không ghim
 * @property {string} list danh sách bước dịch lên trong quãng ghim
 * @property {string} item từng bước
 * @property {string} bar thanh tiến độ trong bước (--tab-progress)
 * @property {string} title tiêu đề bước (tô màu theo cuộn, trigger của icon)
 * @property {string} icon icon tam giác cạnh tiêu đề
 * @property {string} line từng dòng mô tả đã tách sẵn
 * @property {string} slide ảnh của từng bước, cùng thứ tự với bước
 * @property {string} [notch] rãnh khuyết bên ảnh
 */

/**
 * Từ xl: khối bước ghim theo cuộn, theo apexus_services_scroll của site mẫu (giữ thứ tự tạo trigger):
 * - bước có tâm qua tâm màn thì `active` (trigger center center → bottom center, onEnter/onEnterBack),
 *   ảnh cùng thứ tự `active`; số thứ tự và crossfade ảnh do CSS section chuyển theo lớp này;
 * - ghim hàng khi tâm hàng tới tâm màn, quãng ghim PIN_DISTANCE (pinSpacing), scrub 1.2; danh sách dịch
 *   y 0 → −PIN_DISTANCE, rãnh khuyết y 0 → NOTCH_SHIFT;
 * - thanh tiến độ mỗi bước --tab-progress 0% → 100% khi bước đi từ top center tới bottom center (scrub 0);
 * - tiêu đề, từng dòng mô tả tô màu (scrub 1), icon đổi xám → cam (scrub 0.5).
 * ?qa=1 và prefers-reduced-motion: không ghim, giữ bước 1, cha của hàng đệm dưới đúng quãng ghim để
 * section cao bằng site mẫu.
 *
 * @param {Element|null} section gốc section
 * @param {ServicesScrollPinSelectors} selectors
 */
export function servicesScrollPin (section, selectors) {
	if (!section) return;
	const row = section.querySelector(selectors.row);
	const list = section.querySelector(selectors.list);
	const notch = selectors.notch ? section.querySelector(selectors.notch) : null;
	const items = [...section.querySelectorAll(selectors.item)];
	const slides = [...section.querySelectorAll(selectors.slide)];
	if (!row || !list || !items.length) return;
	const stage = row.parentElement;

	const setActive = (index) => {
		items.forEach((item, i) => item.classList.toggle("active", i === index));
		slides.forEach((slide, i) => slide.classList.toggle("active", i === index));
	};

	gsap.matchMedia().add({ desktop: DESKTOP, reduce: REDUCED_MOTION }, (context) => {
		const { desktop, reduce } = context.conditions;
		if (!desktop) return undefined;
		if (reduce || isQaMode()) {
			// Đơn vị rem để khoảng đệm đổi theo root khi đổi bề rộng, như quãng ghim.
			stage.style.paddingBottom = `calc(${PIN_DISTANCE}/1920*100rem)`;
			return () => {
				stage.style.paddingBottom = "";
			};
		}

		setActive(0);
		items.forEach((item, i) => {
			ScrollTrigger.create({
				trigger: item,
				start: "center center",
				end: "bottom center",
				onEnter: () => setActive(i),
				onEnterBack: () => setActive(i),
			});
		});

		const pin = gsap.timeline({
			scrollTrigger: {
				trigger: row,
				pin: row,
				pinSpacing: true,
				start: "center center",
				end: () => `+=${designPx(PIN_DISTANCE)}`,
				scrub: 1.2,
				invalidateOnRefresh: true,
			},
		});
		pin.fromTo(list, { y: 0 }, { y: () => -designPx(PIN_DISTANCE), ease: "none", duration: 0.5 }, 0);
		if (notch) pin.fromTo(notch, { y: 0 }, { y: () => designPx(NOTCH_SHIFT), ease: "none", duration: 0.5 }, 0);

		items.forEach((item) => {
			const bar = item.querySelector(selectors.bar);
			if (!bar) return;
			gsap.fromTo(bar, { "--tab-progress": "0%" }, {
				"--tab-progress": "100%",
				ease: "none",
				scrollTrigger: { trigger: item, start: "top center", end: "bottom center", scrub: 0 },
			});
		});

		items.forEach((item) => {
			const title = item.querySelector(selectors.title);
			const icon = item.querySelector(selectors.icon);
			if (title) {
				fillLine(title);
				if (icon) {
					gsap.fromTo(icon, { color: "rgb(195, 202, 211)" }, {
						color: "rgb(228, 87, 46)",
						ease: "power2.inOut",
						scrollTrigger: { trigger: title, start: "top center", end: "bottom center", scrub: 0.5 },
					});
				}
			}
			item.querySelectorAll(selectors.line).forEach((line) => fillLine(line));
		});
		return () => setActive(0);
	});
}
