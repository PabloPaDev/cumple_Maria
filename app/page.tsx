"use client"

import { useEffect, useState, useRef, useCallback } from "react"
import { BouncingMaria } from "@/components/bouncing-maria"
import { MariaFace } from "@/components/maria-face"
import { ParallaxFotos } from "@/components/parallax-fotos"

const BIRTHDAY_AUDIO_SRC = "/CANCION MARIA.mp3"

function starSeed(seed: number): number {
	const x = Math.sin(seed * 12.9898) * 43758.5453
	return x - Math.floor(x)
}

const PARTY_ICONS = ["🎂", "🎈", "🎁", "🎉", "🥳", "🍰", "🧁", "🎊", "🕯️", "🎀"] as const

function PartyIcons({ className = "text-3xl" }: { className?: string }) {
	return PARTY_ICONS.map((icon) => (
		<span key={icon} className={className} aria-hidden>
			{icon}
		</span>
	))
}

const FLOATING_STARS = Array.from({ length: 20 }, (_, i) => ({
	left: starSeed(i) * 100,
	top: starSeed(i + 100) * 100,
	duration: 2 + starSeed(i + 200) * 3,
	size: Math.round(40 + starSeed(i + 300) * 48),
}))

export default function CumpleCutre() {
	const [timeLeft, setTimeLeft] = useState({
		days: 0,
		hours: 0,
		minutes: 0,
		seconds: 0,
	})
	const audioRef = useRef<HTMLAudioElement>(null)
	const [musicStarted, setMusicStarted] = useState(false)
	const [isModern, setIsModern] = useState(false)

	const targetDate = new Date("2046-05-18T00:00:00").getTime()

	useEffect(() => {
		const interval = setInterval(() => {
			const now = new Date().getTime()
			const difference = targetDate - now

			if (difference > 0) {
				setTimeLeft({
					days: Math.floor(difference / (1000 * 60 * 60 * 24)),
					hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
					minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
					seconds: Math.floor((difference % (1000 * 60)) / 1000),
				})
			}
		}, 1000)

		return () => clearInterval(interval)
	}, [targetDate])

	const forcePlay = useCallback(() => {
		const audio = audioRef.current
		if (audio?.paused) {
			void audio.play().catch(() => {})
		}
	}, [])

	const startUnstoppableMusic = useCallback(async () => {
		if (musicStarted) return

		const audio = audioRef.current
		if (audio) {
			audio.volume = 1
			audio.loop = true
			audio.currentTime = 0
			await audio.play().catch(() => {})
		}

		setMusicStarted(true)
	}, [musicStarted])

	useEffect(() => {
		const unlockEvents = ["click", "touchstart", "keydown"] as const

		const tryStart = () => {
			void startUnstoppableMusic()
		}

		unlockEvents.forEach((event) => {
			document.addEventListener(event, tryStart, { passive: true })
		})

		return () => {
			unlockEvents.forEach((event) => {
				document.removeEventListener(event, tryStart)
			})
		}
	}, [startUnstoppableMusic])

	useEffect(() => {
		if (!musicStarted) return

		const audio = audioRef.current
		if (!audio) return

		const resume = () => forcePlay()

		audio.addEventListener("pause", resume)
		audio.addEventListener("ended", resume)
		audio.addEventListener("stalled", resume)

		const keepAlive = window.setInterval(forcePlay, 400)

		const onVisible = () => {
			if (document.visibilityState === "visible") forcePlay()
		}

		document.addEventListener("visibilitychange", onVisible)
		window.addEventListener("focus", forcePlay)

		return () => {
			audio.removeEventListener("pause", resume)
			audio.removeEventListener("ended", resume)
			audio.removeEventListener("stalled", resume)
			clearInterval(keepAlive)
			document.removeEventListener("visibilitychange", onVisible)
			window.removeEventListener("focus", forcePlay)
		}
	}, [musicStarted, forcePlay])

	useEffect(() => {
		document.documentElement.classList.toggle("modern-ui", isModern)
		return () => document.documentElement.classList.remove("modern-ui")
	}, [isModern])

	return (
		<main
			className={`modern-shell relative min-h-screen overflow-x-hidden transition-[padding] duration-[1400ms] ease-in-out ${
				isModern ? "pb-0" : "cutre-mode pb-24"
			}`}
		>
			<div
				className="modern-bg-layer pointer-events-none fixed inset-0 z-0 transition-opacity duration-[1400ms] ease-in-out"
				style={{ opacity: isModern ? 1 : 0 }}
				aria-hidden
			/>

			<audio
				ref={audioRef}
				src={BIRTHDAY_AUDIO_SRC}
				loop
				preload="auto"
				playsInline
				className="hidden"
				onPause={(e) => void e.currentTarget.play().catch(() => {})}
				onEnded={(e) => {
					e.currentTarget.currentTime = 0
					void e.currentTarget.play().catch(() => {})
				}}
				onStalled={(e) => void e.currentTarget.play().catch(() => {})}
				onError={(e) => {
					e.currentTarget.load()
					void e.currentTarget.play().catch(() => {})
				}}
			/>

			<div className="cutre-layer relative z-10">
				<div className="bg-[#ff0000] py-2 overflow-hidden">
					<marquee
						scrollamount={15}
						className="flex items-center gap-1 text-[#ffff00] text-2xl font-bold"
					>
						<PartyIcons className="text-4xl" />
						{" "}¡¡¡FELIZ CUMPLEAÑOS!!!{" "}
						<PartyIcons className="text-4xl" />
						{" "}★★★ 18 DE MAYO DE 2036 ★★★{" "}
						<PartyIcons className="text-4xl" />
						{" "}¡¡¡QUE CUMPLAS MUCHOS MÁS!!!{" "}
						<PartyIcons className="text-4xl" />
						{" "}¡¡¡FIESTAAAAA!!!{" "}
						<PartyIcons className="text-4xl" />
					</marquee>
				</div>

				<div className="text-center py-8">
					<h1
						className="flex flex-wrap items-center justify-center gap-4 text-6xl md:text-8xl font-bold rainbow-text shake"
						style={{
							textShadow:
								"4px 4px 0 #000, -4px -4px 0 #000, 4px -4px 0 #000, -4px 4px 0 #000",
						}}
					>
						<MariaFace size={72} className="spin-slow md:!w-24 md:!h-24" />
						FELIZ CUMPLEAÑOS
						<MariaFace size={72} className="spin-slow md:!w-24 md:!h-24" />
					</h1>
					<p
						className="mt-6 inline-block border-4 border-[#0000ff] bg-[#ffff00] px-8 py-3 text-4xl font-bold text-[#ff0000] blink shake md:text-6xl"
						style={{ textShadow: "3px 3px #000" }}
					>
						Ya cumples 30
					</p>
					<p
						className="text-3xl mt-4 blink text-[#00ff00]"
						style={{ textShadow: "2px 2px #ff0000" }}
					>
						★★★ ¡¡¡LA MEJOR FIESTA DEL MUNDO!!! ★★★
					</p>
				</div>

				<div className="relative z-50 max-w-4xl mx-auto px-3 py-4 sm:p-8">
					<div
						className="bg-[#0000ff] border-4 sm:border-8 border-[#ffff00] p-4 sm:p-8 rounded-none"
						style={{ boxShadow: "6px 6px 0 #ff0000" }}
					>
						<h2 className="text-center text-base sm:text-2xl md:text-4xl text-[#ffff00] font-bold mb-4 sm:mb-6 blink px-1 sm:px-2 leading-snug sm:leading-tight">
							CUENTA ATRÁS PARA SEGUIR SIENDO IGUAL DE GUAPA A LOS 40
						</h2>

						<div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-4 text-center">
							<div className="min-w-0 bg-[#ff00ff] p-2 sm:p-4 border-2 sm:border-4 border-[#00ff00] sm:bounce-crazy">
								<div
									className="text-3xl sm:text-5xl md:text-7xl font-bold tabular-nums leading-none text-[#ffff00]"
									style={{ textShadow: "2px 2px #000" }}
								>
									{timeLeft.days}
								</div>
								<div className="mt-1 text-xs sm:text-xl text-[#00ffff] font-bold">DÍAS</div>
							</div>

							<div
								className="min-w-0 bg-[#00ff00] p-2 sm:p-4 border-2 sm:border-4 border-[#ff0000] sm:bounce-crazy"
								style={{ animationDelay: "0.1s" }}
							>
								<div
									className="text-3xl sm:text-5xl md:text-7xl font-bold tabular-nums leading-none text-[#ff0000]"
									style={{ textShadow: "2px 2px #000" }}
								>
									{timeLeft.hours}
								</div>
								<div className="mt-1 text-xs sm:text-xl text-[#0000ff] font-bold">HORAS</div>
							</div>

							<div
								className="min-w-0 bg-[#ffff00] p-2 sm:p-4 border-2 sm:border-4 border-[#ff00ff] sm:bounce-crazy"
								style={{ animationDelay: "0.2s" }}
							>
								<div
									className="text-3xl sm:text-5xl md:text-7xl font-bold tabular-nums leading-none text-[#ff00ff]"
									style={{ textShadow: "2px 2px #000" }}
								>
									{timeLeft.minutes}
								</div>
								<div className="mt-1 text-xs sm:text-xl text-[#0000ff] font-bold">MINUTOS</div>
							</div>

							<div
								className="min-w-0 bg-[#00ffff] p-2 sm:p-4 border-2 sm:border-4 border-[#ff0000] sm:bounce-crazy"
								style={{ animationDelay: "0.3s" }}
							>
								<div
									className="text-3xl sm:text-5xl md:text-7xl font-bold tabular-nums leading-none text-[#ff0000]"
									style={{ textShadow: "2px 2px #000" }}
								>
									{timeLeft.seconds}
								</div>
								<div className="mt-1 text-xs sm:text-xl text-[#ff00ff] font-bold">SEGUNDOS</div>
							</div>
						</div>
					</div>
				</div>

				<div className="flex justify-center gap-8 py-8 flex-wrap">
					<span className="text-8xl spin-slow" aria-hidden>
						🎂
					</span>
					<span className="text-8xl bounce-crazy" aria-hidden>
						🎈
					</span>
					<span
						className="text-8xl spin-slow"
						style={{ animationDirection: "reverse" }}
						aria-hidden
					>
						🎁
					</span>
					<span
						className="text-8xl bounce-crazy"
						style={{ animationDelay: "0.2s" }}
						aria-hidden
					>
						🎉
					</span>
					<span className="text-8xl spin-slow" aria-hidden>
						🥳
					</span>
				</div>
			</div>

			<ParallaxFotos isModern={isModern} onModernChange={setIsModern} />

			<div
				className={`relative z-10 py-8 text-center transition-opacity duration-[1400ms] ease-in-out ${
					isModern ? "pointer-events-none opacity-0" : "opacity-100"
				}`}
				aria-hidden={isModern}
			>
				<div className="relative z-10 text-center py-8">
					<div
						className="inline-block bg-[#ff0000] text-[#ffff00] text-3xl md:text-5xl font-bold p-6 border-8 border-dashed border-[#00ff00] shake"
						style={{ transform: "rotate(-3deg)" }}
					>
						<span className="inline-flex items-center gap-3">
							<MariaFace size={56} className="bounce-crazy" />
							¡¡¡LA MÚSICA NO SE PUEDE PARAR!!!
							<MariaFace size={56} className="bounce-crazy" />
						</span>
					</div>
				</div>
			</div>

			<div
				className={`transition-opacity duration-[1400ms] ease-in-out ${
					isModern ? "pointer-events-none opacity-0" : "opacity-100"
				}`}
				aria-hidden={isModern}
			>
				<BouncingMaria />
			</div>

			<div
				className={`fixed inset-0 pointer-events-none overflow-hidden z-30 transition-opacity duration-[1400ms] ease-in-out ${
					isModern ? "opacity-0" : "opacity-100"
				}`}
				aria-hidden={isModern}
			>
				{FLOATING_STARS.map((star, i) => (
					<span
						key={i}
						className="absolute"
						style={{
							left: `${star.left}%`,
							top: `${star.top}%`,
							animation: `spin-slow ${star.duration}s linear infinite`,
							opacity: 0.85,
						}}
					>
						<MariaFace size={star.size} />
					</span>
				))}
			</div>

			<div
				className={`fixed bottom-0 left-0 right-0 z-40 bg-[#00ff00] py-2 transition-opacity duration-[1400ms] ease-in-out ${
					isModern ? "pointer-events-none opacity-0" : "opacity-100"
				}`}
				aria-hidden={isModern}
			>
				<marquee
					scrollamount={20}
					direction="right"
					className="flex items-center gap-1 text-[#ff00ff] text-xl font-bold"
				>
					<PartyIcons className="text-3xl" />
					{" "}¡¡¡ESTA PÁGINA ES MUY CUTRE Y LO SABEMOS!!!{" "}
					<PartyIcons className="text-3xl" />
					{" "}★ ¡¡¡CUMPLEAÑOS 2036!!! ★{" "}
					<PartyIcons className="text-3xl" />
					{" "}¡¡¡NO PUEDES ESCAPAR DE LA MÚSICA!!!{" "}
					<PartyIcons className="text-3xl" />
				</marquee>
			</div>
		</main>
	)
}
