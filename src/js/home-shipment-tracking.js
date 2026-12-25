/** Hai tab Shipment Tracking / Finding Warehouse đổi form hiển thị. */
export function homeShipmentTracking () {
	const $section = $(".section-home-shipment-tracking");
	if (!$section.length) return;
	const activate = ($tab) => {
		const id = $tab.attr("aria-controls");
		$section.find(".shipment-tab").removeClass("active").attr("aria-selected", "false");
		$tab.addClass("active").attr("aria-selected", "true");
		$section.find(".shipment-form").removeClass("active");
		$section.find(`#${id}`).addClass("active");
	};
	$section.on("click", ".shipment-tab", function () {
		activate($(this));
	});
	$section.on("keydown", ".shipment-tab", function (e) {
		if (e.key === "Enter" || e.key === " ") {
			e.preventDefault();
			activate($(this));
		}
	});
}
