import React, { useState, useEffect, useCallback } from "react";
import { getCldImageUrl, getCldVideoUrl } from "next-cloudinary";
import { Download, Clock, FileDown, FileUp } from "lucide-react";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import { filesize } from "filesize";
import { Video } from "@/types/indev";

dayjs.extend(relativeTime);

interface VideoCardProps {
  video: Video;
  onDownload: (url: string, title: string) => void;
}

const VideoCard: React.FC<VideoCardProps> = ({ video, onDownload }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [previewError, setPreviewError] = useState(false);

  const getThumbnailUrl = useCallback((publicId: string) => {
    return getCldImageUrl({
      src: publicId,
      width: 400,
      height: 225,
      crop: "fill",
      gravity: "auto",
      format: "jpg",
      quality: "auto",
      assetType: "video",
    });
  }, []);

  const getFullVideoUrl = useCallback((publicId: string) => {
    return getCldVideoUrl({
      src: publicId,
      width: 1920,
      height: 1080,
    });
  }, []);

  const getPreviewVideoUrl = useCallback((publicId: string) => {
    return getCldVideoUrl({
      src: publicId,
      width: 400,
      height: 225,
      rawTransformations: [
        "e_preview:duration_15:max_seg_9:min_seg_dur_1",
      ],
    });
  }, []);

  // Safely format file size
  const formatSize = useCallback(
    (bytes: number | string | null | undefined) => {
      if (bytes === null || bytes === undefined || bytes === "") {
        return "0 Bytes";
      }

      const size = Number(bytes);

      if (!Number.isFinite(size) || size < 0) {
        return "0 Bytes";
      }

      return filesize(size);
    },
    []
  );

  const formatDuration = useCallback((seconds: number) => {
    if (!Number.isFinite(seconds) || seconds < 0) {
      return "0:00";
    }

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.round(seconds % 60);

    return `${minutes}:${remainingSeconds
      .toString()
      .padStart(2, "0")}`;
  }, []);

  // Convert sizes to numbers safely
  const originalSize = Number(video.originalSize);
  const compressedSize = Number(video.compressedSize);

  // A compressed size of 0/NaN means compression hasn't happened yet (or the
  // field hasn't landed) — that is NOT the same as "0 bytes = 100% saved".
  // Treat it as "not ready" instead of computing a misleading percentage.
  const hasValidSizes =
    Number.isFinite(originalSize) &&
    originalSize > 0 &&
    Number.isFinite(compressedSize) &&
    compressedSize > 0;

  // Clamp to 0-100 in case compressedSize ever exceeds originalSize
  // (can happen on tiny files where compression overhead adds bytes).
  const compressionPercentage = hasValidSizes
    ? Math.min(100, Math.max(0, Math.round((1 - compressedSize / originalSize) * 100)))
    : null;

  useEffect(() => {
    setPreviewError(false);
  }, [isHovered]);

  const handlePreviewError = () => {
    setPreviewError(true);
  };

  return (
    <div
      className="group rounded-2xl border border-white/10 bg-[#17161A] overflow-hidden transition-colors hover:border-white/20"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="aspect-video relative bg-black/40">
        {isHovered ? (
          previewError ? (
            <div className="w-full h-full flex items-center justify-center bg-white/[0.03]">
              <p className="text-sm text-[#9A968C]">Preview not available</p>
            </div>
          ) : (
            <video
              src={getPreviewVideoUrl(video.publicId)}
              autoPlay
              muted
              loop
              className="w-full h-full object-cover"
              onError={handlePreviewError}
            />
          )
        ) : (
          <img
            src={getThumbnailUrl(video.publicId)}
            alt={video.title}
            className="w-full h-full object-cover"
          />
        )}

        {/* corner brackets, consistent with the rest of the app */}
        <div className="pointer-events-none absolute left-2 top-2 h-4 w-4 border-l-2 border-t-2 border-[#C4F042]/0 transition-colors group-hover:border-[#C4F042]/70" />
        <div className="pointer-events-none absolute right-2 top-2 h-4 w-4 border-r-2 border-t-2 border-[#C4F042]/0 transition-colors group-hover:border-[#C4F042]/70" />
        <div className="pointer-events-none absolute bottom-2 left-2 h-4 w-4 border-b-2 border-l-2 border-[#C4F042]/0 transition-colors group-hover:border-[#C4F042]/70" />
        <div className="pointer-events-none absolute bottom-2 right-2 h-4 w-4 border-b-2 border-r-2 border-[#C4F042]/0 transition-colors group-hover:border-[#C4F042]/70" />

        <div className="absolute bottom-2 right-2 flex items-center gap-1 rounded-md bg-black/70 px-2 py-1 text-xs font-medium text-[#EDEAE3]">
          <Clock size={13} />
          {formatDuration(video.duration)}
        </div>
      </div>

      <div className="p-4">
        <h2 className="text-base font-semibold text-[#EDEAE3] truncate">{video.title}</h2>
        {video.description && (
          <p className="mt-1 text-sm text-[#9A968C] line-clamp-2">{video.description}</p>
        )}
        <p className="mt-2 text-xs text-[#6B675F]">
          Uploaded {dayjs(video.createdAt).fromNow()}
        </p>

        <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
          <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.02] px-3 py-2">
            <FileUp size={16} className="text-[#9A968C] shrink-0" />
            <div className="min-w-0">
              <div className="text-xs text-[#9A968C]">Original</div>
              <div className="text-[#EDEAE3] font-medium truncate">
                {formatSize(video.originalSize)}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.02] px-3 py-2">
            <FileDown size={16} className="text-[#C4F042] shrink-0" />
            <div className="min-w-0">
              <div className="text-xs text-[#9A968C]">Compressed</div>
              <div className="text-[#EDEAE3] font-medium truncate">
                {hasValidSizes ? formatSize(video.compressedSize) : "Processing…"}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <div className="text-sm">
            <span className="text-[#9A968C]">Compression: </span>
            <span className="font-semibold text-[#C4F042]">
              {hasValidSizes ? `${compressionPercentage}%` : "—"}
            </span>
          </div>
          <button
            className="flex items-center gap-1.5 rounded-lg bg-[#C4F042] px-3 py-1.5 text-sm font-semibold text-[#111013] transition-transform hover:scale-[1.03] active:scale-[0.97]"
            onClick={() =>
              onDownload(getFullVideoUrl(video.publicId), video.title)
            }
          >
            <Download size={15} />
            Download
          </button>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;