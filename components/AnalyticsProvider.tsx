"use client";

import { Suspense } from "react";
import AnalyticsListener from "@/components/AnalyticsListener";

export default function AnalyticsProvider() {
	return (
		<Suspense fallback={null}>
			<AnalyticsListener />
		</Suspense>
	);
}
