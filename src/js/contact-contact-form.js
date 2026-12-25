import { niceSelect } from "./nice-select";

const ROOT = ".section-contact-contact-form";

/** Hai tab của form: đổi pane, đổi nền thanh tab theo tab đang chọn (trái hay phải). */
function tabs ($root) {
	const $tabs = $root.find(".contact-form-tabs");
	const select = ($tab) => {
		const $titles = $tabs.find(".contact-form-tab");
		const index = $titles.index($tab);
		$titles.removeClass("is-active").attr("aria-selected", "false");
		$tab.addClass("is-active").attr("aria-selected", "true");
		$tabs.find(".contact-form-pane").removeClass("is-active").eq(index).addClass("is-active");
		$tabs.toggleClass("is-alt", index > 0);
	};
	$tabs.on("click", ".contact-form-tab", function () {
		select($(this));
	});
	$tabs.on("keydown", ".contact-form-tab", function (e) {
		if (e.key !== "Enter" && e.key !== " ") return;
		e.preventDefault();
		select($(this));
	});
}

export function contactContactForm () {
	const $root = $(ROOT);
	if (!$root.length) return;
	tabs($root);
	niceSelect($root);
}
