import Image from "next/image"
import { FACE_IMAGES, type FaceImageSrc } from "@/lib/face-images"
import { cn } from "@/lib/utils"

type MariaFaceProps = {
	src?: FaceImageSrc
	size?: number
	className?: string
	style?: React.CSSProperties
	priority?: boolean
}

export function MariaFace({
	src = FACE_IMAGES[0],
	size = 48,
	className,
	style,
	priority,
}: MariaFaceProps) {
	return (
		<Image
			src={src}
			alt=""
			width={size}
			height={size}
			priority={priority}
			aria-hidden
			className={cn("inline-block shrink-0 object-contain mix-blend-screen", className)}
			style={{ width: size, height: size, ...style }}
		/>
	)
}
