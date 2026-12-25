/**
 * FAQs accordion of the service detail page. Opening an item closes the others
 * (one open at a time, the first one open on load like the reference site).
 * The open state is the `.active` class on `.sdc-faq-item`: it turns the title
 * orange and flips the chevron; the answer slides with jQuery.
 */
export function serviceDetailServiceDetailContent () {
	const $section = $(".section-service-detail-service-detail-content");
	if (!$section.length) return;

	const $items = $section.find(".sdc-faq-item");
	$items.not(".active").find(".sdc-faq-answer").hide();

	const close = ($item) => {
		$item.removeClass("active");
		$item.find(".sdc-faq-title").attr("aria-expanded", "false");
		$item.find(".sdc-faq-answer").stop(true, true).slideUp(300);
	};

	$section.on("click", ".sdc-faq-title", function (event) {
		event.preventDefault();
		const $item = $(this).closest(".sdc-faq-item");
		if ($item.hasClass("active")) {
			close($item);
			return;
		}
		$items.filter(".active").each(function () {
			close($(this));
		});
		$item.addClass("active");
		$(this).attr("aria-expanded", "true");
		$item.find(".sdc-faq-answer").stop(true, true).slideDown(300);
	});
}
