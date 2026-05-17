"use client"

import { useEffect, useRef, useState } from "react"
import { MariaFace } from "@/components/maria-face"
import { FACE_IMAGES } from "@/lib/face-images"

const DESKTOP_SIZE = 360
const DESKTOP_SPEED = 2.8
const MOBILE_BREAKPOINT = 640

function getBounceConfig() {
	if (typeof window === "undefined") {
		return { size: DESKTOP_SIZE, speed: DESKTOP_SPEED }
	}

	const mobile = window.innerWidth < MOBILE_BREAKPOINT
	return {
		size: mobile ? 110 : DESKTOP_SIZE,
		speed: mobile ? 0.75 : DESKTOP_SPEED,
	}
}

export function BouncingMaria() {
	const containerRef = useRef<HTMLDivElement>(null)
	const configRef = useRef({ size: DESKTOP_SIZE, speed: DESKTOP_SPEED })
	const [faceIndex, setFaceIndex] = useState(0)
	const [mariaSize, setMariaSize] = useState(DESKTOP_SIZE)
	const stateRef = useRef({
		x: 40,
		y: 40,
		vx: DESKTOP_SPEED,
		vy: DESKTOP_SPEED * 0.85,
	})

	useEffect(() => {
		const applyConfig = () => {
			const config = getBounceConfig()
			const prevSize = configRef.current.size
			configRef.current = config
			setMariaSize(config.size)

			if (containerRef.current) {
				containerRef.current.style.width = `${config.size}px`
				containerRef.current.style.height = `${config.size}px`
			}

			const state = stateRef.current
			const scale = prevSize > 0 ? config.size / prevSize : 1
			state.x *= scale
			state.y *= scale
			state.vx = Math.sign(state.vx || 1) * config.speed
			state.vy = Math.sign(state.vy || 1) * config.speed * 0.85

			const { innerWidth, innerHeight } = window
			state.x = Math.min(state.x, Math.max(0, innerWidth - config.size))
			state.y = Math.min(state.y, Math.max(0, innerHeight - config.size))
		}

		const tick = () => {
			const { size, speed } = configRef.current
			const { innerWidth, innerHeight } = window
			let { x, y, vx, vy } = stateRef.current
			let bounced = false

			x += vx
			y += vy

			if (x <= 0) {
				if (vx < 0) bounced = true
				x = 0
				vx = speed
			}
			if (y <= 0) {
				if (vy < 0) bounced = true
				y = 0
				vy = speed * 0.85
			}
			if (x + size >= innerWidth) {
				if (vx > 0) bounced = true
				x = innerWidth - size
				vx = -speed
			}
			if (y + size >= innerHeight) {
				if (vy > 0) bounced = true
				y = innerHeight - size
				vy = -speed * 0.85
			}

			stateRef.current = { x, y, vx, vy }

			if (bounced) {
				setFaceIndex((current) => (current + 1) % FACE_IMAGES.length)
			}

			if (containerRef.current) {
				containerRef.current.style.transform = `translate(${x}px, ${y}px)`
			}

			rafId = requestAnimationFrame(tick)
		}

		applyConfig()
		let rafId = requestAnimationFrame(tick)

		window.addEventListener("resize", applyConfig)

		return () => {
			cancelAnimationFrame(rafId)
			window.removeEventListener("resize", applyConfig)
		}
	}, [])

	return (
		<div
			ref={containerRef}
			className="pointer-events-none fixed left-0 top-0 z-30 sm:z-40 will-change-transform"
			style={{ width: mariaSize, height: mariaSize }}
		>
			<MariaFace
				key={FACE_IMAGES[faceIndex]}
				src={FACE_IMAGES[faceIndex]}
				size={mariaSize}
				className="h-full w-full opacity-90 sm:opacity-100"
				priority
			/>
		</div>
	)
}
