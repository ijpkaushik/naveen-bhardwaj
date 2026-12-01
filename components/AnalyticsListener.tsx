"use client";

import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import {
	trackEmailClick,
	trackEvent,
	trackMapsClick,
	trackPhoneClick,
	trackServiceInterest,
	trackWhatsAppClick,
} from "@/lib/analytics";

function getClickLocation(el: HTMLElement) {
	return (
		el.getAttribute("data-analytics-location") ||
		el.closest("[data-analytics-location]")?.getAttribute(
			"data-analytics-location",
		) ||
		"page"
	);
}

export default function AnalyticsListener() {
	const pathname = usePathname();
	const searchParams = useSearchParams();

	useEffect(() => {
		const pagePath =
			pathname +
			(searchParams?.toString() ? `?${searchParams.toString()}` : "");

		trackEvent("page_view", {
			page_path: pagePath,
			page_title: document.title,
		});
	}, [pathname, searchParams]);

	useEffect(() => {
		function onClick(e: MouseEvent) {
			const target = e.target as Element | null;
			if (!target) return;

			const el = target.closest("a,button,[data-analytics-event]") as
				| HTMLElement
				| null;
			if (!el) return;

			const location = getClickLocation(el);
			const customEvent = el.getAttribute("data-analytics-event");

			const serviceId = el.getAttribute("data-analytics-service-id") || "";
			const serviceName = el.getAttribute("data-analytics-service-name") || "";
			const categoryId = el.getAttribute("data-analytics-category-id") || "";
			const categoryName = el.getAttribute("data-analytics-category-name") || "";

			if (customEvent === "service_interest" && serviceId) {
				trackServiceInterest(serviceId, serviceName, location);
			} else if (customEvent) {
				trackEvent(customEvent, {
					click_location: location,
					service_id: serviceId || undefined,
					service_name: serviceName || undefined,
					category_id: categoryId || undefined,
					category_name: categoryName || undefined,
				});
			}

			if (el.tagName !== "A") return;
			const href = (el as HTMLAnchorElement).href || el.getAttribute("href") || "";
			if (!href) return;

			if (href.startsWith("tel:")) {
				trackPhoneClick(href, location);
				return;
			}

			if (
				href.includes("wa.me/") ||
				href.includes("api.whatsapp.com") ||
				href.includes("whatsapp.com")
			) {
				trackWhatsAppClick(href, location);
				return;
			}

			if (href.startsWith("mailto:")) {
				trackEmailClick(href, location);
				return;
			}

			if (
				href.includes("google.com/maps") ||
				href.includes("maps.google.com") ||
				href.includes("maps.app.goo.gl")
			) {
				trackMapsClick(href, location);
			}
		}

		document.addEventListener("click", onClick, true);
		return () => document.removeEventListener("click", onClick, true);
	}, []);

	return null;
}
