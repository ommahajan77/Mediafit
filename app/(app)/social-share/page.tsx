"use client"

import React, { useState, useEffect, useRef } from 'react'
import { CldImage } from 'next-cloudinary'
import { Space_Grotesk, Inter } from 'next/font/google'

const displayFont = Space_Grotesk({ subsets: ['latin'], weight: ['500', '700'], variable: '--font-display' })
const bodyFont = Inter({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-body' })

const socialFormats = {
  "Instagram Square (1:1)": { width: 1080, height: 1080, aspectRatio: "1:1" },
  "Instagram Portrait (4:5)": { width: 1080, height: 1350, aspectRatio: "4:5" },
  "Twitter Post (16:9)": { width: 1200, height: 675, aspectRatio: "16:9" },
  "Twitter Header (3:1)": { width: 1500, height: 500, aspectRatio: "3:1" },
  "Facebook Cover (205:78)": { width: 820, height: 312, aspectRatio: "205:78" },
};

type SocialFormat = keyof typeof socialFormats;

export default function SocialShare() {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [selectedFormat, setSelectedFormat] = useState<SocialFormat>("Instagram Square (1:1)");
  const [isUploading, setIsUploading] = useState(false);
  const [isTransforming, setIsTransforming] = useState(false);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (uploadedImage) {
      setIsTransforming(true);
    }
  }, [selectedFormat, uploadedImage])

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setIsUploading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch("/api/image-upload", {
        method: "POST",
        body: formData
      })

      if (!response.ok) throw new Error("Failed to upload image");

      const data = await response.json();
      setUploadedImage(data.publicId);

    } catch (error) {
      console.log(error)
      alert("Failed to upload image");
    } finally {
      setIsUploading(false);
    }
  };

  const handleDownload = () => {
    if (!imageRef.current) return;

    fetch(imageRef.current.src)
      .then((response) => response.blob())
      .then((blob) => {
        const url = window.URL.createObjectURL(blob)
        const link = document.createElement("a");
        link.href = url;
        link.download = `${selectedFormat
          .replace(/\s+/g, "_")
          .toLowerCase()}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
        document.body.removeChild(link);
      })
  }

  return (
    <div className={`${displayFont.variable} ${bodyFont.variable}`} style={{ fontFamily: 'var(--font-body)' }}>
      <div className="min-h-screen bg-[#111013] text-[#EDEAE3]">
        <div className="container mx-auto p-4 max-w-4xl py-14">

          {/* Header */}
          <div className="mb-10 text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C4F042]">
              Crop &middot; resize &middot; export
            </span>
            <h1
              className="mt-3 text-4xl sm:text-5xl font-bold tracking-tight"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Frame it for every feed
            </h1>
            <p className="mt-3 text-sm text-[#9A968C]">
              Upload once, crop to any platform&apos;s native aspect ratio.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#17161A] p-6 sm:p-8">

            {/* Upload */}
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.15em] text-[#9A968C] mb-3">
                01 &middot; Upload
              </h2>
              <label
                htmlFor="file-upload"
                className="flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-white/15 bg-white/[0.02] py-10 text-center cursor-pointer transition-colors hover:border-[#C4F042]/50 hover:bg-white/[0.04]"
              >
                <svg className="h-6 w-6 text-[#9A968C]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1M7 9l5-5m0 0l5 5m-5-5v12" />
                </svg>
                <span className="text-sm font-medium text-[#EDEAE3]">
                  {uploadedImage ? "Choose a different image" : "Drop an image, or click to browse"}
                </span>
                <span className="text-xs text-[#9A968C]">PNG, JPG up to 10MB</span>
                <input
                  id="file-upload"
                  type="file"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>

              {isUploading && (
                <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-1/3 animate-pulse rounded-full bg-[#C4F042]" />
                </div>
              )}
            </div>

            {uploadedImage && (
              <div className="mt-10">

                {/* Format picker — literal proportional frames instead of a dropdown */}
                <h2 className="text-xs font-semibold uppercase tracking-[0.15em] text-[#9A968C] mb-3">
                  02 &middot; Choose a frame
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {(Object.keys(socialFormats) as SocialFormat[]).map((format) => {
                    const { width, height } = socialFormats[format];
                    const ratio = width / height;
                    const isSelected = format === selectedFormat;
                    return (
                      <button
                        key={format}
                        type="button"
                        onClick={() => setSelectedFormat(format)}
                        className={`flex flex-col items-center gap-2 rounded-lg border px-3 py-3 text-left transition-colors ${
                          isSelected
                            ? "border-[#C4F042] bg-[#C4F042]/10"
                            : "border-white/10 bg-white/[0.02] hover:border-white/25"
                        }`}
                      >
                        <div className="flex h-10 w-full items-center justify-center">
                          <div
                            className={`rounded-[2px] border-2 ${isSelected ? "border-[#C4F042]" : "border-[#9A968C]"}`}
                            style={{
                              width: ratio >= 1 ? "36px" : `${36 * ratio}px`,
                              height: ratio >= 1 ? `${36 / ratio}px` : "36px",
                            }}
                          />
                        </div>
                        <span className={`text-xs font-medium leading-tight ${isSelected ? "text-[#EDEAE3]" : "text-[#C9C6BE]"}`}>
                          {format}
                        </span>
                        <span
                          className="text-[11px] text-[#9A968C]"
                          style={{ fontFamily: 'var(--font-display)' }}
                        >
                          {width}&times;{height}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Preview, framed like a viewfinder */}
                <h2 className="text-xs font-semibold uppercase tracking-[0.15em] text-[#9A968C] mt-10 mb-3">
                  03 &middot; Preview
                </h2>
                <div className="relative flex justify-center rounded-xl bg-black/40 p-8">
                  {/* corner brackets */}
                  <div className="pointer-events-none absolute left-4 top-4 h-5 w-5 border-l-2 border-t-2 border-[#C4F042]" />
                  <div className="pointer-events-none absolute right-4 top-4 h-5 w-5 border-r-2 border-t-2 border-[#C4F042]" />
                  <div className="pointer-events-none absolute bottom-4 left-4 h-5 w-5 border-b-2 border-l-2 border-[#C4F042]" />
                  <div className="pointer-events-none absolute bottom-4 right-4 h-5 w-5 border-b-2 border-r-2 border-[#C4F042]" />

                  {isTransforming && (
                    <div className="absolute inset-0 flex items-center justify-center rounded-xl bg-[#111013]/60 z-10">
                      <div className="h-6 w-6 animate-spin rounded-full border-2 border-white/20 border-t-[#C4F042]" />
                    </div>
                  )}

                  <CldImage
                    width={socialFormats[selectedFormat].width}
                    height={socialFormats[selectedFormat].height}
                    src={uploadedImage}
                    sizes="100vw"
                    alt="transformed image"
                    crop="fill"
                    aspectRatio={socialFormats[selectedFormat].aspectRatio}
                    gravity='auto'
                    ref={imageRef}
                    onLoad={() => setIsTransforming(false)}
                    className="max-h-[420px] w-auto rounded-md"
                  />
                </div>

                {/* Download */}
                <div className="mt-6 flex justify-end">
                  <button
                    onClick={handleDownload}
                    className="flex items-center gap-2 rounded-lg bg-[#C4F042] px-5 py-2.5 text-sm font-semibold text-[#111013] transition-transform hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-8-4V4m0 12l-4-4m4 4l4-4" />
                    </svg>
                    Download for {selectedFormat}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}