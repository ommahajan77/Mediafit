"use client"
import React, { useState } from 'react'
import axios from 'axios'
import { useRouter } from 'next/navigation'
import { Space_Grotesk, Inter } from 'next/font/google'

const displayFont = Space_Grotesk({ subsets: ['latin'], weight: ['500', '700'], variable: '--font-display' })
const bodyFont = Inter({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-body' })

function VideoUpload() {
  const [file, setFile] = useState<File | null>(null)
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [isUploading, setIsUploading] = useState(false)

  const router = useRouter()
  //max file size of 60 mb

  const MAX_FILE_SIZE = 70 * 1024 * 1024

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!file) return;

    if (file.size > MAX_FILE_SIZE) {
      //TODO: add notification
      alert("File size too large")
      return;
    }

    setIsUploading(true)
    const formData = new FormData();
    formData.append("file", file);
    formData.append("title", title);
    formData.append("description", description);
    formData.append("originalSize", file.size.toString());

    try {
      const response = await axios.post("/api/video-upload", formData)
      // check for 200 response
      router.push("/")
    } catch (error) {
      console.log(error)
      // notification for failure
    } finally {
      setIsUploading(false)
    }

  }

  const formatBytes = (bytes: number) => {
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
  }

  const percentOfLimit = file ? Math.min(100, (file.size / MAX_FILE_SIZE) * 100) : 0

  return (
    <div className={`${displayFont.variable} ${bodyFont.variable}`} style={{ fontFamily: 'var(--font-body)' }}>
      <div className="min-h-screen bg-[#111013] text-[#EDEAE3]">
        <div className="container mx-auto p-4 max-w-2xl py-14">

          {/* Header */}
          <div className="mb-10 text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C4F042]">
              Add to library
            </span>
            <h1
              className="mt-3 text-4xl sm:text-5xl font-bold tracking-tight"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Upload a video
            </h1>
            <p className="mt-3 text-sm text-[#9A968C]">
              Files up to {formatBytes(MAX_FILE_SIZE)}, ready to share in a moment.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="rounded-2xl border border-white/10 bg-[#17161A] p-6 sm:p-8 space-y-8">

            {/* File */}
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.15em] text-[#9A968C] mb-3">
                01 &middot; Video file
              </h2>
              <label
                htmlFor="video-file"
                className="flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-white/15 bg-white/[0.02] py-10 text-center cursor-pointer transition-colors hover:border-[#C4F042]/50 hover:bg-white/[0.04]"
              >
                <svg className="h-6 w-6 text-[#9A968C]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <span className="text-sm font-medium text-[#EDEAE3]">
                  {file ? "Choose a different file" : "Drop a video, or click to browse"}
                </span>
                <span className="text-xs text-[#9A968C]">MP4, MOV, WebM and more</span>
                <input
                  id="video-file"
                  type="file"
                  accept="video/*"
                  onChange={(e) => setFile(e.target.files?.[0] || null)}
                  className="hidden"
                  required
                />
              </label>

              {file && (
                <div className="mt-4 rounded-lg border border-white/10 bg-black/20 px-4 py-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="truncate text-[#EDEAE3] font-medium pr-3">{file.name}</span>
                    <span
                      className="shrink-0 text-[#9A968C]"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {formatBytes(file.size)}
                    </span>
                  </div>
                  <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className={`h-full rounded-full ${percentOfLimit > 90 ? "bg-[#E2574C]" : "bg-[#C4F042]"}`}
                      style={{ width: `${percentOfLimit}%` }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Title */}
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.15em] text-[#9A968C] mb-3">
                02 &middot; Title
              </h2>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Give your video a name"
                className="w-full rounded-lg border border-white/10 bg-white/[0.02] px-4 py-2.5 text-sm text-[#EDEAE3] placeholder:text-[#6B675F] outline-none transition-colors focus:border-[#C4F042]/50"
                required
              />
            </div>

            {/* Description */}
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.15em] text-[#9A968C] mb-3">
                03 &middot; Description
              </h2>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="What's this video about?"
                rows={4}
                className="w-full rounded-lg border border-white/10 bg-white/[0.02] px-4 py-2.5 text-sm text-[#EDEAE3] placeholder:text-[#6B675F] outline-none transition-colors focus:border-[#C4F042]/50 resize-none"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isUploading}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#C4F042] px-5 py-3 text-sm font-semibold text-[#111013] transition-transform hover:scale-[1.01] active:scale-[0.98] disabled:opacity-50 disabled:hover:scale-100"
            >
              {isUploading ? (
                <>
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-[#111013]/30 border-t-[#111013]" />
                  Uploading&hellip;
                </>
              ) : (
                "Upload video"
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default VideoUpload