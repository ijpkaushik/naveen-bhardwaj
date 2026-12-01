import Script from "next/script";
import { gtmIds } from "@/constants/site";

function gtmBootstrap(id: string) {
	return `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${id}');
`;
}

/** Google Tag Manager — loads one or more containers (GTM-...). */
export function GoogleTagManager() {
	if (gtmIds.length === 0) return null;

	return (
		<>
			{gtmIds.map((id) => (
				<Script
					key={id}
					id={`gtm-init-${id}`}
					strategy="beforeInteractive"
					dangerouslySetInnerHTML={{ __html: gtmBootstrap(id) }}
				/>
			))}
		</>
	);
}

export function GoogleTagManagerNoscript() {
	if (gtmIds.length === 0) return null;

	return (
		<>
			{gtmIds.map((id) => (
				<noscript key={id}>
					<iframe
						src={`https://www.googletagmanager.com/ns.html?id=${id}`}
						height="0"
						width="0"
						style={{ display: "none", visibility: "hidden" }}
						title={`Google Tag Manager ${id}`}
					/>
				</noscript>
			))}
		</>
	);
}
