/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef } from "react";
import Hls from "hls.js";

interface BackgroundVideoProps {
  isFlipped?: boolean;
  overlayClass?: string;
  fadeHeightClass?: string;
}

export default function BackgroundVideo({
  isFlipped = false,
  overlayClass = "bg-black/25",
  fadeHeightClass = "h-48"
}: BackgroundVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const hlsSource = "https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8";

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let hls: Hls | null = null;

    if (Hls.isSupported()) {
      hls = new Hls({
        maxMaxBufferLength: 10, // Optimize buffering
        enableWorker: true
      });
      hls.loadSource(hlsSource);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        video.play().catch((err) => {
          console.log("Auto-play blocked by browser. Retrying on user interaction...", err);
        });
      });
    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
      // Native HLS support (Safari, iOS, etc.)
      video.src = hlsSource;
      video.addEventListener("loadedmetadata", () => {
        video.play().catch((err) => {
          console.log("Auto-play blocked by browser.", err);
        });
      });
    }

    return () => {
      if (hls) {
        hls.destroy();
      }
    };
  }, []);

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden select-none pointer-events-none z-0">
      {/* Centered HLS Video */}
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        autoPlay
        className={`absolute top-1/2 left-1/2 min-w-full min-h-full object-cover -translate-x-1/2 -translate-y-1/2 ${
          isFlipped ? "scale-y-[-1]" : ""
        }`}
      />

      {/* Cyber overlay/darkener */}
      <div className={`absolute inset-0 ${overlayClass} transition-colors duration-500`} />

      {/* Ambient bottom linear gradient fade to blend with page body */}
      <div
        className={`absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#050505] to-transparent ${fadeHeightClass}`}
      />
    </div>
  );
}
