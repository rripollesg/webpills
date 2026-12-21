/** Store URLs — rellena cuando estén publicadas en App Store y Google Play. */
export const storeUrls = {
	appStore: '',
	googlePlay: '',
} as const;

/**
 * APK y modelos (GitHub Releases).
 * No van en Vercel: el límite de archivo es 100 MB.
 */
export const apkDownloads = {
	// Demo: APK de Pills oculto hasta el lanzamiento.
	// pills: 'https://github.com/rripollesg/webpills/releases/download/apk-v2.0.0/pills.apk',
	pills: '',
	pillsTv: 'https://github.com/rripollesg/webpills/releases/download/apk-v2.0.0/pills-tv.apk',
} as const;

/** Modelos on-device para la app (LiteRT). */
export const modelDownloads = {
	gemma3_270m: 'https://github.com/rripollesg/webpills/releases/download/apk-v2.0.0/gemma3-270m-it-q8.litertlm',
	qwen25_1_5b:
		'https://github.com/rripollesg/webpills/releases/download/apk-v2.0.0/Qwen2.5-1.5B-Instruct_multi-prefill-seq_q8_ekv4096.litertlm',
} as const;

export function storeHref(url: string, fallback = '#descargar'): string {
	return url.trim() || fallback;
}

export function isStorePending(url: string): boolean {
	return !url.trim();
}

export function isExternalUrl(url: string): boolean {
	return /^https?:\/\//i.test(url);
}
