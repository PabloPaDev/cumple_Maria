export const FINAL_FOTO = "/fotos/niña.png" as const

export const FOTOS = [
	"/fotos/30.png",
	"/fotos/Captura de pantalla 2026-05-17 a les 21.01.48.png",
	"/fotos/Captura de pantalla 2026-05-17 a les 21.23.08.png",
	"/fotos/Captura de pantalla 2026-05-17 a les 21.29.42 (1).png",
	FINAL_FOTO,
] as const

export type FotoSrc = (typeof FOTOS)[number]

export const FINALE_MESSAGE = "feliços 30"

export const FINALE_SUBTITLE =
	"Sempre seràs la nostra chiqueta"
