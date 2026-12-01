export const siteUrl =
	process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
	"https://bhardwajaircon.com";


/** Prefer a single GTM container (correct one for this site). */
export const gtmIds: string[] = (
	process.env.NEXT_PUBLIC_GTM_ID?.trim() || "GTM-KBK9VV77"
)
	.split(",")
	.map((id) => id.trim())
	.filter(Boolean);

/** @deprecated use gtmIds — kept for older imports */
export const gtmId = gtmIds[0] || "";

/** AdSense client ID */
export const adsenseClientId =
	process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID?.trim() ||
	"ca-pub-2340376071122590";

/** Publisher ID for ads.txt */
export const adsensePubId =
	process.env.NEXT_PUBLIC_ADSENSE_PUB_ID?.trim() ||
	adsenseClientId.replace(/^ca-/, "") ||
	"pub-2340376071122590";
