"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Terminal, Cpu, ShieldCheck } from "lucide-react"

interface PreloaderProps {
	onComplete: () => void
}

export function PortfolioPreloader({ onComplete }: PreloaderProps) {
	const [count, setCount] = React.useState(0)
	const [statusIndex, setStatusIndex] = React.useState(0)

	const bootLogs = [
		"Initializing core layout variables...",
		"Injecting multi-cloud networking layers...",
		"Mounting real-time WebSocket messaging buffers...",
		"Booting interactive context particle engines...",
		"System optimization complete. Launching deployment deck..."
	]

	React.useEffect(() => {
		const duration = 4800
		const startTime = performance.now()

		const updateCounter = (now: number) => {
			const elapsed = now - startTime
			const progress = Math.min(elapsed / duration, 1)

			const easeProgress = 1 - Math.pow(1 - progress, 3)
			const currentCount = Math.floor(easeProgress * 100)

			setCount(currentCount)

			if (progress < 1) {
				requestAnimationFrame(updateCounter)
			} else {
				setTimeout(() => {
					onComplete()
				}, 500)
			}
		}

		requestAnimationFrame(updateCounter)

		const logInterval = setInterval(() => {
			setStatusIndex((prev) => (prev < bootLogs.length - 1 ? prev + 1 : prev))
		}, 900)

		return () => clearInterval(logInterval)
	}, [onComplete])

	return (
		<motion.div
			exit={{ y: "-100vh", opacity: 0 }}
			transition={{ ease: [0.76, 0, 0.24, 1], duration: 1.1 }}
			className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-zinc-50 dark:bg-zinc-950 font-mono text-zinc-600 dark:text-zinc-400 select-none px-6"
		>
			{/* Absolute Geometric Grid Line Backings */}
			<div className="absolute inset-0 bg-[linear-gradient(to_right,#1f29370a_1px,transparent_1px),linear-gradient(to_bottom,#1f29370a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-40 dark:opacity-100" />

			{/* Ambient Pulsing Tech Core Glow */}
			<div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-400/20 dark:bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none animate-pulse duration-[4000ms]" />

			<div className="w-full max-w-md space-y-6 relative z-10">

				{/* Dynamic Diagnostics Window Header */}
				<div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800/80 pb-3">
					<div className="flex items-center gap-2 text-zinc-400 dark:text-zinc-500 text-xs">
						<Terminal className="h-3.5 w-3.5 text-indigo-500 dark:text-indigo-400 animate-pulse" />
						<span>sys-loader // deployment-sequence</span>
					</div>
					<div className="flex gap-1">
						<span className="w-1.5 h-1.5 rounded-full bg-zinc-200 dark:bg-zinc-800" />
						<span className="w-1.5 h-1.5 rounded-full bg-zinc-200 dark:bg-zinc-800" />
					</div>
				</div>

				{/* The Giant Statement Matrix Percentage Loader */}
				<div className="flex items-baseline justify-between py-2">
					<h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-zinc-800 dark:text-zinc-100 font-sans">
						{count.toString().padStart(3, "0")}
						<span className="text-indigo-600 dark:text-indigo-400 text-2xl font-light ml-0.5">%</span>
					</h2>
					<span className="text-[10px] font-semibold text-emerald-600 dark:text-emerald-500/80 bg-emerald-500/5 border border-emerald-500/10 rounded px-1.5 py-0.5 tracking-wider uppercase flex items-center gap-1">
						<Cpu className="h-2.5 w-2.5" />
						STABLE_CORE
					</span>
				</div>

				{/* Interactive Processing Progress Bar */}
				<div className="h-[2px] w-full bg-zinc-200 dark:bg-zinc-900 rounded-full overflow-hidden border border-zinc-200/40 dark:border-zinc-900/40">
					<motion.div
						className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500"
						style={{ width: `${count}%` }}
					/>
				</div>

				{/* Real-time Ticking Diagnostics Logs Shell */}
				<div className="h-8 flex items-center justify-start text-[11px] text-zinc-500 dark:text-zinc-500 font-medium tracking-wide">
					<AnimatePresence mode="wait">
						<motion.p
							key={statusIndex}
							initial={{ opacity: 0, y: 4 }}
							animate={{ opacity: 1, y: 0 }}
							exit={{ opacity: 0, y: -4 }}
							transition={{ duration: 0.3 }}
							className="flex items-center gap-2"
						>
							<span className="w-1 h-1 rounded-full bg-indigo-600 dark:bg-indigo-500 animate-ping" />
							{bootLogs[statusIndex]}
						</motion.p>
					</AnimatePresence>
				</div>
			</div>

			{/* Footprint Encryption Security Notice */}
			<div className="absolute bottom-6 flex items-center gap-1.5 text-[10px] text-zinc-400 dark:text-zinc-600 tracking-widest uppercase">
				<ShieldCheck className="h-3.5 w-3.5 text-zinc-400 dark:text-zinc-600" />
				<span>Secure Protocol Session Verified</span>
			</div>
		</motion.div>
	)
}