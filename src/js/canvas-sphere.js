import {
	AmbientLight,
	DirectionalLight,
	Mesh,
	MeshPhongMaterial,
	PerspectiveCamera,
	RepeatWrapping,
	Scene,
	SphereGeometry,
	TextureLoader,
	WebGLRenderer,
} from "three";
import { isQaMode } from "./helper";

const DEFAULTS = {
	texture: "",
	speed: 0.002,
	tilt: Math.PI / 8,
	repeat: [4, 1],
	color: 0xd7d7d7,
	emissiveIntensity: 0.6,
	ambient: 0.6,
	light: [5, 3, 5],
	minWidth: "(min-width: 768px)",
};

/**
 * Khối cầu three.js r159 như widget pxl_sphere (layout-1) của site mẫu:
 * SphereGeometry(1, 64, 64) bọc texture lặp (repeat), MeshPhongMaterial tự phát
 * sáng, ánh sáng môi trường và đèn hướng, camera fov 45 ở z 2.65, nghiêng `tilt`
 * quanh trục x, quay quanh trục y `speed` rad mỗi khung.
 * Chỉ khởi tạo khi khớp `minWidth` (mốc site mẫu ẩn canvas thì không dựng) và
 * canvas tới gần khung nhìn; vòng vẽ dừng khi canvas ra khỏi khung.
 * ?qa=1 và prefers-reduced-motion vẽ một khung đứng yên.
 *
 * @param {HTMLCanvasElement|null} canvas
 * @param {Partial<typeof DEFAULTS>} [options] texture mặc định lấy data-texture của canvas
 */
export function canvasSphere (canvas, options = {}) {
	if (!canvas) return;
	const opts = { ...DEFAULTS, texture: canvas.dataset.texture || "", ...options };
	const still = isQaMode() || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	const mq = window.matchMedia(opts.minWidth);
	let scene = null;
	let visible = false;
	let frame = null;

	const init = () => {
		const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
		renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
		renderer.setClearColor(0x000000, 0);
		const world = new Scene();
		const camera = new PerspectiveCamera(45, 1, 0.1, 100);
		camera.position.z = 2.65;

		const render = () => renderer.render(world, camera);
		const texture = new TextureLoader().load(opts.texture, render, undefined, () => {
			console.warn(`canvasSphere: không tải được texture ${opts.texture}`);
		});
		texture.wrapS = RepeatWrapping;
		texture.wrapT = RepeatWrapping;
		texture.repeat.set(...opts.repeat);
		const material = new MeshPhongMaterial({
			color: opts.color,
			emissive: opts.color,
			emissiveIntensity: opts.emissiveIntensity,
			map: texture,
			transparent: true,
			shininess: 10,
		});
		const globe = new Mesh(new SphereGeometry(1, 64, 64), material);
		globe.rotation.x = opts.tilt;
		world.add(globe);
		world.add(new AmbientLight(0xffffff, opts.ambient));
		const light = new DirectionalLight(0xffffff, 1);
		light.position.set(...opts.light);
		world.add(light);

		const resize = () => {
			const { clientWidth: w, clientHeight: h } = canvas;
			if (!w || !h) return;
			renderer.setSize(w, h, false);
			camera.aspect = w / h;
			camera.updateProjectionMatrix();
			render();
		};
		resize();
		window.addEventListener("resize", resize);
		return { globe, render };
	};

	const loop = () => {
		scene.globe.rotation.y += opts.speed;
		scene.render();
		frame = visible ? requestAnimationFrame(loop) : null;
	};

	const update = () => {
		if (!visible || !mq.matches) return;
		if (!scene) scene = init();
		if (!still && !frame) frame = requestAnimationFrame(loop);
	};

	new IntersectionObserver((entries) => {
		visible = entries.some((entry) => entry.isIntersecting);
		update();
	}, { rootMargin: "200px 0px" }).observe(canvas);
	mq.addEventListener("change", update);
}
