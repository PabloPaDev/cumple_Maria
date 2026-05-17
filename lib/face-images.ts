export const FACE_IMAGES = [
	"/maria.png",
	"/CARA 2.png",
	"/CARA 3.png",
	"/CARA RARA (1).png",
] as const

export type FaceImageSrc = (typeof FACE_IMAGES)[number]
