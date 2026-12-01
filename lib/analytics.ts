export type AnalyticsParams = Record<
	string,
	string | number | boolean | undefined
>;

declare global {
	interface Window {
		dataLayer?: Record<string, unknown>[];
		gtag?: (...args: unknown[]) => void;
	}
}

export function trackEvent(eventName: string, params: AnalyticsParams = {}) {
	if (typeof window === "undefined") return;

	const payload = {
		event: eventName,
		...params,
	};

	window.dataLayer = window.dataLayer || [];
	window.dataLayer.push(payload);

	if (typeof window.gtag === "function") {
		window.gtag("event", eventName, params);
	}
}

export function trackPhoneClick(href: string, location?: string) {
	trackEvent("phone_click", {
		link_url: href,
		click_location: location || "unknown",
	});
}

export function trackWhatsAppClick(href: string, location?: string) {
	trackEvent("whatsapp_click", {
		link_url: href,
		click_location: location || "unknown",
	});
}

export function trackEmailClick(href: string, location?: string) {
	trackEvent("email_click", {
		link_url: href,
		click_location: location || "unknown",
	});
}

export function trackMapsClick(href: string, location?: string) {
	trackEvent("maps_click", {
		link_url: href,
		click_location: location || "unknown",
	});
}

export function trackServiceInterest(
	serviceId: string,
	serviceName: string,
	source?: string,
) {
	trackEvent("service_interest", {
		service_id: serviceId,
		service_name: serviceName,
		click_location: source || "unknown",
	});
}

export function trackCategorySelect(categoryId: string, categoryName: string) {
	trackEvent("category_select", {
		category_id: categoryId,
		category_name: categoryName,
	});
}

export function trackGalleryOpen(kind: string, url?: string) {
	trackEvent("gallery_open", {
		media_kind: kind,
		media_url: url,
	});
}
