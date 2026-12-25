import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/*==================== Smooth scroll ====================*/
// Site mẫu chạy Lenis ở mọi mốc: bật cùng mốc với tuỳ chọn đọc được từ site mẫu (không đọc được thì mặc định của Lenis).
// Nơi khác gọi window.lenis?.stop() / start() / scrollTo(), nên khi Lenis không chạy các lời gọi đó tự bỏ qua.
export function smoothScroll () {
	const lenis = new Lenis({
		"autoRaf": false
	});
	gsap.registerPlugin(ScrollTrigger);
	lenis.on("scroll", ScrollTrigger.update);
	gsap.ticker.add((time) => lenis.raf(time * 1000));
	gsap.ticker.lagSmoothing(0);
	window.lenis = lenis;
}
