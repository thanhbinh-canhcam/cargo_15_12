import AOS from "aos";
import lozad from "lozad";
import { setBackgroundElement, buttonToTop, menuSpy, stickElementToEdge, isQaMode, qaFreeze } from "./helper";
import { header } from "./header";
import { footer } from "./footer";
import { swiperInit } from "./swiper";
import { smoothScroll } from "./smooth-scroll";
import { effects } from "./effects";
import { serviceListIntegrations } from "./service-list-integrations";
import { serviceListServicesGrid } from "./service-list-services-grid";
import { serviceListBrandLogos } from "./service-list-brand-logos";
import { serviceDetailServiceDetailContent } from "./service-detail-service-detail-content";
import { homeBanner } from "./home-banner";
import { homeServices } from "./home-services";
import { homeShipmentTracking } from "./home-shipment-tracking";
import { homeBrandLogos } from "./home-brand-logos";
import { homeMissionQuote } from "./home-mission-quote";
import { homeHowItWorks } from "./home-how-it-works";
import { aboutMissionQuote } from "./about-mission-quote";
import { aboutAboutIntro } from "./about-about-intro";
import { aboutAwards } from "./about-awards";
import { aboutHowItWorks } from "./about-how-it-works";
import { aboutTeam } from "./about-team";
import { aboutTestimonials } from "./about-testimonials";
import { homeAboutStats } from "./home-about-stats";
import { homeAwards } from "./home-awards";
import { homePortfolio } from "./home-portfolio";
import { homeBlog } from "./home-blog";
import { homeIntegrations } from "./home-integrations";
import { homeWarehouseMapPricing } from "./home-warehouse-map-pricing";
import { homeTestimonials } from "./home-testimonials";
import { aboutBrandLogos } from "./about-brand-logos";
import { careerDetailJobContent } from "./career-detail-job-content";
import { contactContactForm } from "./contact-contact-form";
$(document).ready(function () {
	smoothScroll();
	setBackgroundElement();
	stickElementToEdge();
	menuSpy();
	buttonToTop();
	header.init();
	footer.init();
	swiperInit();
	serviceListIntegrations();
	serviceListServicesGrid();
	serviceListBrandLogos();
	serviceDetailServiceDetailContent();
	homeBanner();
	homeServices();
	effects();
	homeShipmentTracking();
	homeBrandLogos();
	homeMissionQuote();
	homeHowItWorks();
	aboutMissionQuote();
	aboutAboutIntro();
	aboutAwards();
	aboutHowItWorks();
	aboutTeam();
	aboutTestimonials();
	homeAboutStats();
	homeAwards();
	homePortfolio();
	homeBlog();
	homeIntegrations();
	homeWarehouseMapPricing();
	homeTestimonials();
	aboutBrandLogos();
	careerDetailJobContent();
	contactContactForm();
});
// Chế độ ?qa=1: ready handler thứ hai chạy sau khối trên (kể cả module section
// được ráp thêm vào cuối khối), rồi chạy lại khi trang load xong.
$(document).ready(qaFreeze);
$(window).on("load", qaFreeze);

/*==================== Aos Init ====================*/
// Chế độ QA giữ phần tử đã hiện, không ẩn lại khi cuộn ngược.
AOS.init({
	offset: 100,
	once: isQaMode(),
});
/*==================== Lazyload JS ====================*/
const observer = lozad(); // lazy loads elements with default selector as '.lozad'
observer.observe();

window.FE = {
	lozad: observer.observe,
};
