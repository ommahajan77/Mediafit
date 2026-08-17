"use client"
import React, { useState, useEffect, useCallback } from 'react'
import axios from 'axios'
import VideoCard from '@/components/VideoCard'
import { Video } from '@/types/indev'

function Home() {
    const [videos, setVideos] = useState<Video[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    const fetchVideos = useCallback(async () => {
        try {
            const response = await axios.get("/api/videos")
            if (Array.isArray(response.data)) {
                setVideos(response.data)
            } else {
                throw new Error("Unexpected response format")
            }
        } catch (error) {
            console.log(error)
            setError("Failed to fetch videos")
        } finally {
            setLoading(false)
        }
    }, [])

    useEffect(() => {
        fetchVideos()
    }, [fetchVideos])

    // fixed: was creating an inner function and never calling it
    const handleDownload = useCallback((url: string, title: string) => {
        const link = document.createElement("a")
        link.href = url
        link.setAttribute("download", `${title}.mp4`)
        link.setAttribute("target", "_blank")
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
    }, [])

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#0a0a0c] text-white/60">
                Loading...
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-[#0a0a0c] text-white">
            {/* inline keyframes so this never depends on a global CSS file */}
            <style>{`
                @keyframes fade-in-up {
                    from { opacity: 0; transform: translateY(12px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>

            {/* Ambient glow backdrop */}
            <div className="pointer-events-none fixed inset-0 overflow-hidden -z-10">
                <div className="absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-fuchsia-600/20 blur-[120px]" />
                <div className="absolute top-1/3 -right-20 h-96 w-96 rounded-full bg-indigo-600/20 blur-[120px]" />
            </div>

            <div className="relative container mx-auto px-4 py-10">
                {/* Header */}
                <div className="mb-10 flex flex-col gap-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-fuchsia-400">
                        Your Library
                    </span>
                    <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-white via-white to-white/60 bg-clip-text text-transparent">
                        Videos
                    </h1>
                    <p className="text-sm text-white/50">
                        {videos.length} {videos.length === 1 ? "video" : "videos"} ready to watch
                    </p>
                </div>

                {error && (
                    <div className="mb-6 rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                        {error}
                    </div>
                )}

                {videos.length === 0 ? (
                    <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] py-24 text-center">
                        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/5 ring-1 ring-white/10">
                            <svg
                                className="h-7 w-7 text-white/40"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={1.5}
                                    d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                                />
                            </svg>
                        </div>
                        <p className="text-lg font-medium text-white/80">No videos yet</p>
                        <p className="max-w-xs text-sm text-white/40">
                            Videos you add will show up here, ready to watch or download.
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {videos.map((video, i) => (
                            <div
                                key={video.id}
                                style={{
                                    animation: `fade-in-up 0.5s ease-out ${Math.min(i, 8) * 60}ms both`,
                                }}
                            >
                                <VideoCard video={video} onDownload={handleDownload} />
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}

export default Home