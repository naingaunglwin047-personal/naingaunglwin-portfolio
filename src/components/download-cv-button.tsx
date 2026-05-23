"use client"

import * as React from "react"
import { Download, CheckCircle2, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"

export function DownloadCVButton() {
	const [downloadState, setDownloadState] = React.useState<"idle" | "fetching" | "success">("idle")

	const handleDownload = async () => {
		if (downloadState !== "idle") return

		setDownloadState("fetching")

		try {
			// Fetching from the public folder route
			const response = await fetch("/NaingAungLwin_CV.pdf")
			if (!response.ok) throw new Error("Resume asset not found")

			const blob = await response.blob()
			const url = window.URL.createObjectURL(blob)

			// Creating a hidden link to trigger an explicit background download file assignment
			const link = document.createElement("a")
			link.href = url
			link.setAttribute("download", "NaingAungLwin_CV.pdf")
			document.body.appendChild(link)
			link.click()

			// Cleanup DOM footprint
			link.parentNode?.removeChild(link)
			window.URL.revokeObjectURL(url)

			// Set explicit success state window
			setDownloadState("success")
			setTimeout(() => setDownloadState("idle"), 3000)
		} catch (error) {
			console.error("Download pipeline failed:", error)
			setDownloadState("idle")
		}
	}

	return (
		<Button
			size="lg"
			onClick={handleDownload}
			disabled={downloadState === "fetching"}
			className="rounded-xl font-medium shadow-md transition-all duration-300 px-7 min-w-[190px] relative overflow-hidden bg-indigo-600 hover:bg-indigo-500 text-white border border-indigo-500/20"
		>
			{downloadState === "idle" && (
				<span className="flex items-center gap-2">
					<Download className="h-4 w-4" />
					Download CV
				</span>
			)}

			{downloadState === "fetching" && (
				<span className="flex items-center gap-2 text-indigo-200">
					<Loader2 className="h-4 w-4 animate-spin" />
					Pulling Asset...
				</span>
			)}

			{downloadState === "success" && (
				<span className="flex items-center gap-2 text-emerald-300">
					<CheckCircle2 className="h-4 w-4 animate-bounce" />
					CV Downloaded!
				</span>
			)}
		</Button>
	)
}