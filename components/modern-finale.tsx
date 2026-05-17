"use client"

import { FINALE_MESSAGE, FINALE_SUBTITLE } from "@/lib/fotos"
import { Playfair_Display, DM_Sans } from "next/font/google"

const playfair = Playfair_Display({
	subsets: ["latin"],
	weight: ["400", "500"],
})

const dmSans = DM_Sans({
	subsets: ["latin"],
	weight: ["400", "500"],
})

type ModernFinaleProps = {
	visible: boolean
}

export function ModernFinale({ visible }: ModernFinaleProps) {
	return (
		<div
			className={`${dmSans.className} relative z-20 px-6 pb-32 pt-4 text-center transition-all duration-[1400ms] ease-in-out ${
				visible
					? "translate-y-0 opacity-100"
					: "pointer-events-none translate-y-8 opacity-0"
			}`}
			aria-live="polite"
			aria-hidden={!visible}
		>
			<h2
				className={`${playfair.className} mx-auto max-w-4xl text-5xl font-normal leading-none tracking-[-0.02em] text-stone-950 md:text-7xl lg:text-8xl`}
			>
				{FINALE_MESSAGE}
			</h2>
			<p className="mx-auto mt-8 max-w-md text-base font-normal leading-relaxed text-stone-500 md:text-lg">
				{FINALE_SUBTITLE}
			</p>
		</div>
	)
}
