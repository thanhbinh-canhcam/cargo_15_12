export function generateTabsSticky () {
	if (!$('#menu-spy').length) return;
	const $tabs = $('#menu-spy ul');
	const $sections = $('section[data-title]');
	const listSections = [];
	if (!$sections.length) {
		$('#menu-spy').parent().hide();
		return;
	};
	$sections.each(function () {
		const id = $(this).attr('id')
		const title = $(this).attr('data-title')
		if (!id) return;
		listSections.push({
			id,
			title,
		})
	})
	const itemsHtml = listSections.map((s, i) => `<li class="tabs__item">
		<a class="tabs__link" href="#${s.id}" data-target="${s.id}">
		${s.title}
		</a>
	</li>`.trim()).join("");
	$tabs.html(`${itemsHtml}`);
}
export function setBackgroundElement () {
	$("[setBackground]").each(function () {
		var background = $(this).attr("setBackground");
		$(this).css({
			"background-image": "url(" + background + ")",
			"background-size": "cover",
			"background-position": "center center",
		});
	});
}
export function detectCloseElement ({
	box,
	button,
	funcClose,
}) {
	$(document).on("click", function (e) {
		if (!$(e.target).closest(box).length && (!$(e.target).is(button) && !$(e.target).closest(button).length)) {
			funcClose();
		}
	});
	// esc
	$(document).keyup(function (e) {
		if (e.key === "Escape") {
			funcClose();
		}
	});
	// overlay-blur
}
// Source chỉ có Lenis khi site mẫu dùng Lenis (bước map tự thêm src/js/smooth-scroll.js).
// Khi Lenis đã khởi tạo nó sở hữu scroll của window, nên mọi lệnh cuộn phải đi
// qua đây: gọi thẳng window.scrollTo hoặc $.animate({scrollTop}) sẽ bị vòng lặp
// rAF của Lenis ghi đè ngay khung hình sau. Không có Lenis (hoặc dưới mốc bật)
// thì window.lenis không tồn tại và nhánh gốc chạy y như cũ.
// `duration` chỉ dành cho nhánh fallback — KHÔNG chuyển xuống Lenis, vì duration
// của Lenis tính bằng giây.
export function scrollToTarget (target, options = {}) {
	const { offset = 0, immediate = false, duration = 400 } = options;
	if (window.lenis) {
		window.lenis.scrollTo(target, { offset: offset, immediate: immediate });
		return;
	}
	const top = typeof target === "number" ? target : $(target).offset().top;
	$("html, body").animate({ scrollTop: top + offset }, immediate ? 0 : duration);
}

export function buttonToTop () {
	let windowHeight = $(window).height();
	$(document).on("scroll", function () {
		let scrollTop = $(window).scrollTop();
		let documentHeight = $(document).height();
		if (scrollTop + windowHeight > documentHeight - windowHeight) {
			$(".button-to-top").addClass("active");
		} else {
			$(".button-to-top").removeClass("active");
		}
	});
	$(document).on("click", ".button-to-top", function () {
		scrollToTarget(0);
	});
}

export function ToggleItem () {
	const nodeParent = $(".wrap-item-toggle");
	const nodeItem = nodeParent.find(".item-toggle");
	const nodeTitle = nodeItem.find(".title");
	nodeTitle.on("click", function () {
		$(this).toggleClass("active").next().slideToggle().closest(".item-toggle").siblings().find(".title").removeClass("active").next().slideUp();
	});
}

/**
 * parent, children, item, button, initItem
 * @param { parent, children, item, button, initItem} listNode
 */
export function funcExpandContent (listNode) {
	const { parent, children, item, button, initItem, gap = 0 } = listNode;
	if (!$(parent).length) return;
	let itemHeight = $(item).outerHeight();
	let gapCalculate = gap ? Number($(parent).find(children).css("column-gap").slice(0, -2)) * gap : 0;
	let initHeight = itemHeight * initItem + gapCalculate;
	let originalHeight = $(parent).find(children).outerHeight();
	if (originalHeight < initHeight) {
		$(button).remove();
	} else {
		$(parent).css("height", initHeight);
	}
	$(button).on("click", function () {
		if ($(this).hasClass("expand")) {
			$(parent).css("height", initHeight);
			$(this).find("span").text("Xem thêm");
		} else {
			$(parent).css("height", originalHeight);
			// setTimeout(() => {
			// 	$(parent).css("height", "auto");
			// }, 1000);
			$(this).find("span").text("Rút gọn");
		}
		$(this).toggleClass("expand");
	});
}

export function clickScrollToDiv (nodeEle, heightSpacing = () => { }) {
	$(nodeEle).on("click", function (event) {
		let height = 0;
		$(this).addClass("active").siblings().removeClass("active");
		if (heightSpacing) {
			height = heightSpacing();
		} else {
			height = 0;
		}
		if (this.hash !== "") {
			event.preventDefault();
			var hash = this.hash;
			scrollToTarget(hash, { offset: -height, duration: 800 });
		}
	});
}

export function appendCaptchaASP () {
	if (!$("#ctl00_mainContent_ctl01_pnlFormWizard").length) return;
	// Select the div element you want to observe
	const myDiv = document.querySelector("#ctl00_mainContent_ctl01_pnlFormWizard");
	// Create a new MutationObserver object
	const observer = new MutationObserver(function (mutations) {
		mutations.forEach(function (mutation) {
			console.log("Run");
			appendCaptcha();
		});
	});
	// Configure the observer to listen for changes to the "class" attribute
	const config = { attributes: true, characterData: true, childList: true };
	// Start observing the target div element
	observer.observe(myDiv, config);
	function appendCaptcha () {
		$(".form-group.frm-captcha").appendTo(".wrap-form-submit");
		$(".form-group.frm-btnwrap").appendTo(".wrap-form-submit");
	}
	appendCaptcha();
}
export function replaceSvgImages () {
	$(".img-svg").each(function () {
		const $img = $(this);
		const imgURL = $img.attr("src");
		const imgClass = $img.attr("class");
		const imgWidth = $img.attr("width");
		const imgHeight = $img.attr("height");

		$.ajax({
			url: imgURL,
			dataType: "text",
			success: function (svgContent) {
				// Create a new div to hold the SVG content
				const $svgDiv = $("<div>").html(svgContent);
				const $svg = $svgDiv.find("svg");

				// Apply original image attributes to SVG
				if (imgClass) {
					$svg.addClass(imgClass);
				}

				// Replace the image with the SVG
				$img.replaceWith($svg);
			},
			error: function (error) {
				console.error("Error fetching SVG:", error);
			},
		});
	});
}
export function indicatorSlide () {
	if ($(".indicator-swipe").length > 0) {
		var callback = function (entries) {
			entries.forEach(function (entry) {
				if (entry.isIntersecting) {
					entry.target.classList.add("active");
					setTimeout(function () {
						entry.target.classList.remove("active");
					}, 3000);
				}
			});
		};

		var observer = new IntersectionObserver(callback);
		var animationItems = document.querySelectorAll(".indicator-swipe");
		animationItems.forEach(function (item) {
			observer.observe(item);
		});
	}
}

export function countUpInit () {
	const countUpElements = document.querySelectorAll(".countup");
	let countUp;
	countUpElements.forEach((element) => {
		const targetNumber = element.getAttribute("data-number");
		// Check if number is decimal values
		const is_decimal = targetNumber?.includes(".");
		countUp = new CountUp(element, targetNumber, {
			duration: 4,
			separator: ".",
			decimal: ",",
			enableScrollSpy: true,
			decimalPlaces: is_decimal ? 2 : 0,
		});
		if (!countUp.error) {
			countUp.start();
		} else {
			console.error(countUp.error);
		}
	});
	return {
		reset: () => {
			countUp.reset();
		},
		start: () => {
			countUp.start();
		},
	};
}
export function stickElementToEdge () {
	var target = $("[stick-to-edge]");
	target.each(function () {
		const $this = $(this);
		const edgePosition = $this.attr("edge-placement") ? "inner" : "screen";
		const position = $this.attr("stick-to-edge");
		const unstick = $this.attr("unstick-min") || 1200;
		let offset =
			($(window).width() - $(".default-container-js").width()) / 2;
		if (edgePosition === "inner") {
			if (
				$this.closest(".container") &&
				$this.closest(".container").closest(".container-fluid")
			) {
				const newOffset = Math.abs(
					$(".wide-container-js").offset().left -
					$(".default-container-js").offset().left
				);
				offset = newOffset;
			}
		}
		if (position === "left") {
			$this.css({
				"margin-left": `-${offset}px`,
				"--ml": `${Math.abs(offset)}`,
			});
		}
		if (position === "right") {
			$this.css({
				"margin-right": `-${offset}px`,
				"--mr": `${Math.abs(offset)}`,
			});
		}
		if ($(window).width() < unstick) {
			$this.removeAttr("style");
			$this.css({
				"--ml": "0",
				"--mr": "0",
			});
		}
	});
}
const SIZES_DURATION = 300;

export const isDesktop = () => window.matchMedia("(min-width: 1024px)").matches;
export const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Dùng chung: thẻ sản phẩm ở collection và buybar ở product detail.
// `height: auto` không transition được, nên mở bằng scrollHeight rồi trả về auto
// khi xong để danh sách tự co giãn; đóng thì ghim lại px trước khi về 0. Thời
// lượng cố định 300ms — KHÔNG chép công thức |delta| × 4ms của nguồn vì nó cho
// ra thời lượng không đoán trước (ghi trong spec 03).
export function openSizes (el) {
	clearTimeout(el.sizesTimer);
	if (prefersReducedMotion()) {
		el.style.height = "auto";
		return;
	}
	el.style.height = el.scrollHeight + "px";
	el.sizesTimer = setTimeout(function () {
		el.style.height = "auto";
	}, SIZES_DURATION);
}

export function closeSizes (el) {
	clearTimeout(el.sizesTimer);
	if (prefersReducedMotion()) {
		el.style.height = "0px";
		return;
	}
	el.style.height = el.scrollHeight + "px";
	// Ép reflow để bước từ auto -> px được ghi nhận, nếu không trình duyệt gộp
	// hai lần gán và height nhảy thẳng về 0 không có transition.
	void el.offsetHeight;
	el.style.height = "0px";
}

export function menuSpy () {
	var elm = document.querySelector("#menu-spy");
	let debounceTimer;
	let isActive = false;

	var ms = new MenuSpy(elm, {
		activeClass: "active",
		threshold: 300,
		callback: function (currentItem) {
			const nodeParent = $(".section-scrollTo-active");
			clearTimeout(debounceTimer);
			isActive = true;
			debounceTimer = setTimeout(function () {
				$(nodeParent).scrollTo("li.active", 800);
				isActive = false;
			}, 1000);
		},
	});
}
/*==================== Chế độ QA (?qa=1) ====================*/
// Toolbox QA mở trang kèm ?qa=1 để chụp và đo bản dựng cùng trạng thái với ảnh
// site mẫu. Không có tham số thì mọi hàm dưới đây không làm gì.
export const isQaMode = () => new URLSearchParams(window.location.search).get("qa") === "1";

/**
 * Đưa trang về trạng thái đứng yên: Swiper dừng autoplay và về slide đầu,
 * mọi [data-aos] hiện ngay ở trạng thái cuối, animation CSS lặp vô hạn về 0
 * rồi dừng. Gọi được nhiều lần (sau khi các module khởi tạo, và khi trang load).
 */
export function qaFreeze () {
	if (!isQaMode()) return;
	if (!document.getElementById("qa-freeze")) {
		const style = document.createElement("style");
		style.id = "qa-freeze";
		style.textContent = "[data-aos]{transition:none!important;transition-delay:0s!important}";
		document.head.appendChild(style);
	}
	document.querySelectorAll("[data-aos]").forEach((el) => el.classList.add("aos-animate"));
	// Ảnh lozad chỉ tải khi vào khung: ảnh trong slide chưa hiện (slider thành viên, logo) sẽ trống trong ảnh QA chụp.
	// Ở ?qa=1 nạp sẵn mọi ảnh lozad như lozad làm khi phần tử vào khung.
	document.querySelectorAll(".lozad[data-src]:not([data-loaded])").forEach((el) => {
		el.setAttribute("src", el.getAttribute("data-src"));
		el.setAttribute("data-loaded", "true");
	});
	document.querySelectorAll(".lozad[data-background-image]:not([data-loaded])").forEach((el) => {
		el.style.backgroundImage = `url('${el.getAttribute("data-background-image")}')`;
		el.setAttribute("data-loaded", "true");
	});
	document.querySelectorAll(".swiper").forEach((el) => {
		const swiper = el.swiper;
		if (!swiper || swiper.destroyed) return;
		if (swiper.autoplay) swiper.autoplay.stop();
		if (swiper.params.loop) swiper.slideToLoop(0, 0, false);
		else swiper.slideTo(0, 0, false);
	});
	document.getAnimations().forEach((animation) => {
		const timing = animation.effect && animation.effect.getTiming();
		if (!timing || timing.iterations !== Infinity) return;
		animation.currentTime = 0;
		animation.pause();
	});
}
