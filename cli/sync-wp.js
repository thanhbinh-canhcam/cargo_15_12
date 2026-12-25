#!/usr/bin/env node

/**
 * Đẩy CSS/JS đã build từ dist/ sang theme WordPress trên máy local.
 *
 * Bổ sung cho FTP (config-ftp.json) vốn chỉ bắn lên preview server. Đường dẫn
 * theme khai trong config-wp.json (git-ignored, mỗi máy một đường).
 *
 * Chỉ ghi đè file trùng tên, KHÔNG BAO GIỜ xoá: thư mục styles/ còn admin.css,
 * comment.css; scripts/ còn checkout-bridge.js, facetwp-bridge.js,
 * product-detail-bridge.js, comment.js — mirror-delete là mất sạch.
 *
 * Copy xong là cache tự bust: function-setup.php lấy version asset bằng
 * filemtime(), file mới mtime mới.
 *
 * Dùng:
 *   node cli/sync-wp.js            copy một lần
 *   node cli/sync-wp.js --watch    theo dõi dist và copy khi đổi
 */

const fs = require("fs");
const path = require("path");
const chalk = require("chalk");

const CONFIG_FILE = "config-wp.json";
const SAMPLE_FILE = "config-wp.sample.json";
// Phải có đủ 2 file này mới coi là thư mục theme. Đây là hàng rào duy nhất
// chặn việc đổ dist vào một thư mục bất kỳ do gõ nhầm đường dẫn.
const THEME_MARKERS = ["functions.php", "style.css"];
const WATCH_DEBOUNCE = 150;

function fail (message, hint) {
	console.error(chalk.red("✗ " + message));
	if (hint) console.error(chalk.gray("  " + hint));
	process.exit(1);
}

function readConfig () {
	if (!fs.existsSync(CONFIG_FILE)) {
		fail(`Không thấy ${CONFIG_FILE}`, `Chép ${SAMPLE_FILE} thành ${CONFIG_FILE} rồi điền themeDir.`);
	}

	let config;
	try {
		config = JSON.parse(fs.readFileSync(CONFIG_FILE, "utf8"));
	} catch (error) {
		fail(`${CONFIG_FILE} không phải JSON hợp lệ`, error.message);
	}

	const themeDir = String(config.themeDir || "").trim();
	if (!themeDir) fail(`themeDir trong ${CONFIG_FILE} đang trống`);
	if (!fs.existsSync(themeDir)) fail(`themeDir không tồn tại: ${themeDir}`);

	const missing = THEME_MARKERS.filter((file) => !fs.existsSync(path.join(themeDir, file)));
	if (missing.length) {
		fail(`themeDir không giống thư mục theme: thiếu ${missing.join(", ")}`, themeDir);
	}

	const mappings = Array.isArray(config.mappings) ? config.mappings : [];
	if (!mappings.length) fail(`mappings trong ${CONFIG_FILE} đang trống`);

	return { themeDir, mappings };
}

// Copy khi khác size hoặc mtime. So mtime là đủ: esbuild ghi lại file mỗi lần
// build, không cần băm nội dung.
//
// Sai số 1ms là bắt buộc: utimesSync chỉ đặt được mtime ở độ chính xác
// millisecond, trong khi APFS giữ tới nanosecond — copy xong mtime đích lệch
// nguồn một phần nghìn giây, so bằng thì file nào cũng "đổi" mỗi lần chạy.
function needsCopy (src, dest) {
	if (!fs.existsSync(dest)) return true;
	const a = fs.statSync(src);
	const b = fs.statSync(dest);
	return a.size !== b.size || Math.abs(a.mtimeMs - b.mtimeMs) > 1;
}

function syncMapping (themeDir, mapping) {
	const fromDir = mapping.from;
	const toDir = path.join(themeDir, mapping.to);
	const extensions = Array.isArray(mapping.ext) ? mapping.ext : [];
	const results = [];

	if (!fs.existsSync(fromDir)) {
		console.warn(chalk.yellow(`! Bỏ qua ${fromDir} (chưa build?)`));
		return results;
	}
	if (!fs.existsSync(toDir)) fs.mkdirSync(toDir, { recursive: true });

	fs.readdirSync(fromDir, { withFileTypes: true }).forEach((entry) => {
		if (!entry.isFile()) return;
		if (extensions.length && !extensions.some((ext) => entry.name.endsWith(ext))) return;

		const src = path.join(fromDir, entry.name);
		const dest = path.join(toDir, entry.name);
		if (!needsCopy(src, dest)) {
			results.push({ name: entry.name, to: mapping.to, copied: false });
			return;
		}

		fs.copyFileSync(src, dest);
		// Giữ nguyên mtime nguồn để lần chạy sau so sánh đúng.
		const stat = fs.statSync(src);
		fs.utimesSync(dest, stat.atime, stat.mtime);
		results.push({ name: entry.name, to: mapping.to, copied: true, size: stat.size });
	});

	return results;
}

const kb = (bytes) => (bytes / 1024).toFixed(1) + " KB";

function sync (themeDir, mappings) {
	const results = mappings.flatMap((mapping) => syncMapping(themeDir, mapping));
	const copied = results.filter((r) => r.copied);

	copied.forEach((r) => {
		console.log(`  ${chalk.green("→")} ${r.to}/${r.name} ${chalk.gray(kb(r.size))}`);
	});

	const skipped = results.length - copied.length;
	console.log(
		copied.length
			? chalk.green(`✓ ${copied.length} file changed`) + (skipped ? chalk.gray(` · ${skipped} unchanged`) : "")
			: chalk.gray("0 file changed")
	);

	return copied.length;
}

function watch (themeDir, mappings) {
	const chokidar = require("chokidar");
	const dirs = mappings.map((mapping) => mapping.from).filter((dir) => fs.existsSync(dir));
	if (!dirs.length) fail("Không có thư mục nguồn nào để theo dõi", "Chạy npm run build trước.");

	let timer = null;
	const watcher = chokidar.watch(dirs, {
		ignoreInitial: true,
		// esbuild rồi postcss ghi file nhiều nhịp; chờ file đứng yên mới copy,
		// nếu không sẽ đẩy sang theme một bản CSS cụt.
		awaitWriteFinish: { stabilityThreshold: 200, pollInterval: 50 },
	});

	watcher.on("all", () => {
		clearTimeout(timer);
		timer = setTimeout(() => sync(themeDir, mappings), WATCH_DEBOUNCE);
	});

	console.log(chalk.cyan("👀 Đang theo dõi ") + dirs.join(", ") + chalk.gray(" — Ctrl-C để thoát"));

	const stop = () => {
		clearTimeout(timer);
		watcher.close().then(() => process.exit(0));
	};
	process.on("SIGINT", stop);
	process.on("SIGTERM", stop);
}

function main () {
	const { themeDir, mappings } = readConfig();
	console.log(chalk.cyan("📦 Theme: ") + themeDir);

	try {
		sync(themeDir, mappings);
	} catch (error) {
		fail("Copy thất bại", error.message);
	}

	if (process.argv.includes("--watch")) watch(themeDir, mappings);
}

main();
