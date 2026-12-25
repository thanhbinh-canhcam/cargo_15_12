/**
 * Apply form of the career detail page. The CV input is visually hidden behind
 * the "Upload your CV" label; once a file is picked the label shows its name so
 * the applicant can see what will be sent, and falls back to the original text
 * when the selection is cleared.
 */
export function careerDetailJobContent () {
	const $section = $(".section-career-detail-job-content");
	if (!$section.length) return;

	const $text = $section.find(".cdj-file-text");
	const placeholder = $text.text();

	$section.on("change", ".cdj-file-input", function () {
		const file = this.files && this.files[0];
		$text.text(file ? file.name : placeholder);
	});
}
