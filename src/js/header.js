import { isQaMode } from "./helper";

/*==================== Header ====================*/
/**
 * - Màn chờ (.loader): ẩn khi window load; ?qa=1 và reduced motion ẩn ngay lúc DOM sẵn sàng.
 * - Menu desktop: dropdown mở bằng CSS :hover/:focus-within; bấm mũi tên (hoặc mục href="#")
 *   ghim mở bằng .is-open, bấm lại hoặc Escape thì đóng và chặn hover (.is-suppressed) tới khi rời chuột.
 * - Thanh .header-sticky (≥ 1200px): hiện khi cuộn xuống quá thanh header chính, ẩn khi cuộn lên
 *   hoặc về lại đầu trang (như ScrollTrigger "bottom 0" của site mẫu).
 * - Off-canvas (< 1200px): burger mở, nút đóng, nền mờ, Escape đóng; khoá cuộn cả khi có Lenis.
 */

const XL = 1200;
const SCROLL_DELTA = 2;
const HOME_PAGES = ["", "index.html", "home.html"];

const isDesktop = () => window.innerWidth >= XL;
const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function lockScroll () {
	$("body").addClass("disable-scroll");
	window.lenis?.stop();
}

function unlockScroll () {
	$("body").removeClass("disable-scroll");
	window.lenis?.start();
}

const loader = {
	hide: function (instant) {
		$(".loader").toggleClass("is-instant", !!instant).addClass("is-hidden");
	},

	init: function () {
		if (!$(".loader").length) return;
		if (isQaMode() || reducedMotion()) {
			loader.hide(true);
			return;
		}
		if (document.readyState === "complete") loader.hide(false);
		else $(window).one("load", () => loader.hide(false));
	},
};

const dropdown = {
	closeAll: function () {
		$(".header-menu-item").each(function () {
			const shown = this.classList.contains("is-open") || this.matches(":hover") || this.matches(":focus-within");
			$(this).removeClass("is-open").toggleClass("is-suppressed", shown);
		});
		if ($(document.activeElement).closest(".header-menu-item").length) document.activeElement.blur();
	},

	toggle: function ($item) {
		if ($item.hasClass("is-open")) {
			$item.removeClass("is-open").addClass("is-suppressed");
			return;
		}
		$item.siblings(".header-menu-item").removeClass("is-open");
		$item.addClass("is-open").removeClass("is-suppressed");
	},

	init: function () {
		const $header = $(".header");
		$header.on("click", ".header-menu-toggle, .header-menu-link[href='#']", function (e) {
			e.preventDefault();
			dropdown.toggle($(this).closest(".header-menu-item"));
		});
		$header.on("mouseleave", ".header-menu-item", function () {
			$(this).removeClass("is-open is-suppressed");
		});
		$(document).on("click.headerDropdown", function (e) {
			if (!$(e.target).closest(".header-menu-item").length) $(".header-menu-item").removeClass("is-open");
		});
	},
};

const activeLinks = {
	init: function () {
		const page = window.location.pathname.split("/").pop();
		const current = HOME_PAGES.includes(page) ? "index.html" : page;
		$(".header-submenu-link, .header-offcanvas-sublink").each(function () {
			$(this).toggleClass("is-active", $(this).attr("href") === current);
		});
	},
};

const stickyBar = {
	shown: false,
	lastY: 0,
	threshold: 0,

	set: function (show) {
		if (show === stickyBar.shown) return;
		stickyBar.shown = show;
		$(".header-sticky").toggleClass("is-shown", show);
		if (!show) $(".header-sticky .header-menu-item").removeClass("is-open is-suppressed");
	},

	measure: function () {
		stickyBar.threshold = $(".header-main").outerHeight() || 0;
	},

	update: function () {
		const y = window.scrollY;
		const dy = y - stickyBar.lastY;
		if (!isDesktop() || y <= stickyBar.threshold) {
			stickyBar.set(false);
		} else if (dy > SCROLL_DELTA) {
			stickyBar.set(true);
		} else if (dy < -SCROLL_DELTA) {
			stickyBar.set(false);
		}
		if (Math.abs(dy) > SCROLL_DELTA) stickyBar.lastY = y;
	},

	init: function () {
		if (!$(".header-sticky").length) return;
		stickyBar.measure();
		stickyBar.lastY = window.scrollY;
		let ticking = false;
		$(window).on("scroll.headerSticky", function () {
			if (ticking) return;
			ticking = true;
			requestAnimationFrame(function () {
				stickyBar.update();
				ticking = false;
			});
		});
	},
};

const offcanvas = {
	isOpen: function () {
		return $(".header-offcanvas").hasClass("is-open");
	},

	open: function () {
		$(".header-offcanvas").addClass("is-open");
		$(".header-burger").attr("aria-expanded", "true");
		lockScroll();
	},

	close: function () {
		if (!offcanvas.isOpen()) return;
		$(".header-offcanvas").removeClass("is-open");
		$(".header-burger").attr("aria-expanded", "false");
		unlockScroll();
	},

	init: function () {
		$(".header-burger").on("click", function () {
			offcanvas.isOpen() ? offcanvas.close() : offcanvas.open();
		});
		$(".header-offcanvas").on("click", ".header-offcanvas-close, .header-offcanvas-backdrop", offcanvas.close);
		$(".header-offcanvas").on("click", ".header-offcanvas-toggle", function () {
			const $item = $(this).closest(".header-offcanvas-item");
			const open = !$item.hasClass("is-open");
			$item.toggleClass("is-open", open);
			$(this).attr("aria-expanded", open ? "true" : "false");
			$item.children(".header-offcanvas-submenu").stop(true).slideToggle(reducedMotion() ? 0 : 300);
		});
		$(".header-offcanvas").on("click", ".header-offcanvas-link[href='#']", function (e) {
			e.preventDefault();
			$(this).siblings(".header-offcanvas-toggle").trigger("click");
		});
	},
};

export const header = {
	init: function () {
		loader.init();
		activeLinks.init();
		dropdown.init();
		stickyBar.init();
		offcanvas.init();

		$(document).on("keydown.header", function (e) {
			if (e.key !== "Escape") return;
			dropdown.closeAll();
			offcanvas.close();
		});

		let resizeTimer = null;
		$(window).on("resize.header", function () {
			clearTimeout(resizeTimer);
			resizeTimer = setTimeout(function () {
				stickyBar.measure();
				stickyBar.update();
				if (isDesktop()) offcanvas.close();
			}, 150);
		});
	},
};
