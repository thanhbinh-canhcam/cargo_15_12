/*==================== Ô chọn kiểu nice-select ====================*/
// Markup do mixin +NiceSelect (src/components/mixin.pug) sinh, style ở
// src/components/common/NiceSelect.sass. Select gốc ẩn giữ giá trị khi gửi form,
// khối hiển thị mở danh sách; chọn mục thì ghi vào select gốc và phát "change".

const SELECT = ".nice-select";

// Handler uỷ quyền trên document phục vụ mọi ô nice-select trên trang, nên chỉ
// đăng ký một lần dù nhiều khối (footer, form) cùng gọi niceSelect.
let bound = false;

/** Đóng mọi ô đang mở trên trang, trừ `$except`. */
function close ($except) {
	$(`${SELECT}.is-open`).not($except || []).removeClass("is-open")
		.find(".nice-select-box").attr("aria-expanded", "false");
}

function bind () {
	$(document).on("click", `${SELECT} .nice-select-box`, function () {
		const $select = $(this).closest(SELECT);
		close($select);
		const open = !$select.hasClass("is-open");
		$select.toggleClass("is-open", open);
		$(this).attr("aria-expanded", String(open));
	});
	$(document).on("keydown", `${SELECT} .nice-select-box`, function (e) {
		if (e.key !== "Enter" && e.key !== " ") return;
		e.preventDefault();
		$(this).trigger("click");
	});
	$(document).on("click", `${SELECT} .nice-select-option`, function () {
		const $option = $(this);
		const $select = $option.closest(SELECT);
		$option.addClass("is-selected").siblings().removeClass("is-selected");
		$select.find(".nice-select-current").text($option.text());
		$select.find(".nice-select-native").val($option.attr("data-value")).trigger("change");
		close();
	});
	$(document).on("click", (e) => {
		if (!$(e.target).closest(SELECT).length) close();
	});
	$(document).on("keyup", (e) => {
		if (e.key === "Escape") close();
	});
}

/**
 * Bật hành vi nice-select khi `root` có ô chọn: bấm (Enter, Space) khối hiển thị
 * thì mở/đóng danh sách, mở ô này đóng ô khác, bấm ra ngoài hoặc Escape thì đóng.
 * Gọi nhiều lần (nhiều root) vẫn chỉ đăng ký một bộ handler trên document.
 * @param {string|Element|JQuery} root
 */
export function niceSelect (root) {
	if (bound || !$(root).find(SELECT).length) return;
	bound = true;
	bind();
}
