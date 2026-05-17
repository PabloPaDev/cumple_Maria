"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { FINAL_FOTO, FOTOS } from "@/lib/fotos"
import { ModernFinale } from "@/components/modern-finale"

type ScrollFotoProps = {
	src: string
	index: number
	isLast: boolean
	isModern: boolean
}

function ScrollFoto({ src, index, isLast, isModern }: ScrollFotoProps) {
	const ref = useRef<HTMLElement>(null)
	const [visible, setVisible] = useState(false)
	const rotation = index % 2 === 0 ? "-2deg" : "2deg"

	useEffect(() => {
		const element = ref.current
		if (!element || isLast) return

		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) setVisible(true)
			},
			{ threshold: 0.3, rootMargin: "0px 0px -6% 0px" },
		)

		observer.observe(element)
		return () => observer.disconnect()
	}, [isLast])

	useEffect(() => {
		if (isLast) setVisible(true)
	}, [isLast])

	const frameClass = isLast
		? isModern
			? "overflow-hidden rounded-3xl bg-white p-3 shadow-2xl ring-1 ring-stone-200/80"
			: "border-8 border-[#ffff00] bg-[#ff00ff] p-3 shadow-[10px_10px_0_#ff0000]"
		: "border-8 border-[#ffff00] bg-[#ff00ff] p-3 shadow-[10px_10px_0_#ff0000]"

	const frameRotation =
		isLast && isModern ? "rotate(0deg)" : `rotate(${rotation})`

	return (
		<article
			ref={ref}
			id={isLast ? "finale-trigger" : undefined}
			className={`flex items-center justify-center px-4 md:px-10 ${
				isLast ? "min-h-[90vh] py-20" : "min-h-[85vh] py-16"
			}`}
		>
			<div
				className={`relative w-full transition-all duration-[1400ms] ease-in-out md:max-w-lg lg:max-w-xl ${
					isLast ? "max-w-md md:max-w-2xl" : "max-w-sm"
				} ${
					visible || isLast
						? "translate-y-0 scale-100 opacity-100"
						: "translate-y-12 scale-95 opacity-0"
				}`}
				style={{ transitionDelay: isLast ? "0ms" : `${index * 80}ms` }}
			>
				<div
					className={`transition-all duration-[1400ms] ease-in-out ${frameClass}`}
					style={{ transform: frameRotation }}
				>
					<Image
						src={src}
						alt={isLast ? "La nostra chiqueta" : `Recuerdo ${index + 1}`}
						width={800}
						height={600}
						className={`h-auto w-full object-contain transition-all duration-[1400ms] ${
							isLast ? "max-h-[min(65vh,580px)]" : "max-h-[min(70vh,640px)]"
						}`}
						priority={isLast}
					/>
				</div>
			</div>
		</article>
	)
}

type ParallaxFotosProps = {
	isModern: boolean
	onModernChange: (modern: boolean) => void
}

export function ParallaxFotos({ isModern, onModernChange }: ParallaxFotosProps) {
	useEffect(() => {
		const element = document.getElementById("finale-trigger")
		if (!element) return

		const updateMode = (entry: IntersectionObserverEntry) => {
			const rect = entry.boundingClientRect
			const vh = window.innerHeight

			if (entry.isIntersecting) {
				if (entry.intersectionRatio >= 0.28) {
					onModernChange(true)
				} else if (entry.intersectionRatio < 0.1) {
					onModernChange(false)
				}
				return
			}

			if (rect.bottom < 0) {
				onModernChange(true)
			} else if (rect.top > vh) {
				onModernChange(false)
			}
		}

		const observer = new IntersectionObserver(
			(entries) => {
				const entry = entries[0]
				if (entry) updateMode(entry)
			},
			{ threshold: [0, 0.1, 0.28, 0.5, 0.7] },
		)

		observer.observe(element)
		return () => observer.disconnect()
	}, [onModernChange])

	return (
		<section className="relative z-10">
			<h2
				className={`py-10 text-center font-bold transition-all duration-[1400ms] ease-in-out ${
					isModern
						? "text-sm uppercase tracking-[0.35em] text-stone-400 md:text-base"
						: "text-3xl text-[#ffff00] blink md:text-5xl"
				}`}
				style={
					isModern
						? undefined
						: { textShadow: "4px 4px #ff0000, -2px -2px #000" }
				}
			>
				{isModern ? "Els nostres records" : "★★★ RECUERDOS AL HACER SCROLL ★★★"}
			</h2>
			{FOTOS.map((src, index) => (
				<ScrollFoto
					key={src}
					src={src}
					index={index}
					isLast={src === FINAL_FOTO}
					isModern={isModern}
				/>
			))}
			<ModernFinale visible={isModern} />
		</section>
	)
}
