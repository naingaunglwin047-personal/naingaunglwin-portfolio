"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowUp } from "lucide-react"

export function ScrollToTop() {
	const [isVisible, setIsVisible] = React.useState(false)

	React.useEffect(() => {
		const toggleVisibility = () => {
			// Button reveals itself only when the user scrolls down past 400px
			if (window.scrollY > 400) {
				setIsVisible(true)
			} else {
				setIsVisible(false)
			}
		}

		window.addEventListener("scroll", toggleVisibility)
		return () => window.removeEventListener("scroll", toggleVisibility)
	}, [])

	const scrollToTop = () => {
		window.scrollTo({
			top: 0,
			behavior: "smooth",
		})
	}

	return (
		<AnimatePresence>
			{isVisible && (
				<motion.button
					initial={{ opacity: 0, scale: 0.8, y: 20 }}
					animate={{ opacity: 1, scale: 1, y: 0 }}
					exit={{ opacity: 0, scale: 0.8, y: 20 }}
					transition={{ type: "spring", stiffness: 260, damping: 20 }}
					onClick={scrollToTop}
					type="button"
					aria-label="Scroll back to top of the page"
					className="fixed bottom-6 right-6 z-50 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border/80 bg-zinc-950/80 text-zinc-400 shadow-xl backdrop-blur-md hover:bg-zinc-900 hover:text-indigo-400 transition-colors group cursor-pointer"
				>
					{/* Subtle interior bounce indicator animation loop */}
					<motion.div
						animate={{ y: [0, -3, 0] }}
						transition={{
							duration: 2,
							repeat: Infinity,
							ease: "easeInOut",
						}}
					>
						<ArrowUp className="h-5 w-5 transition-transform group-hover:-translate-y-0.5" />
					</motion.div>
				</motion.button>
			)}
		</AnimatePresence>
	)
}