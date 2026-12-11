"use client";

import { useEffect, useRef, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  RotateCw,
  ZoomIn,
  ZoomOut,
  RotateCcw,
} from "lucide-react";
import { toast } from "sonner";

interface SignatureCropperModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  file: File;
  onCropComplete: (croppedFile: File) => void;
  mode?: "signature" | "document" | "photo";
}

// Checkerboard background to represent transparency in the preview
const checkerboardStyle = {
  backgroundColor: "#f8fafc",
  backgroundImage: `
    linear-gradient(45deg, #e2e8f0 25%, transparent 25%), 
    linear-gradient(-45deg, #e2e8f0 25%, transparent 25%), 
    linear-gradient(45deg, transparent 75%, #e2e8f0 75%), 
    linear-gradient(-45deg, transparent 75%, #e2e8f0 75%)
  `,
  backgroundSize: "16px 16px",
  backgroundPosition: "0 0, 0 8px, 8px -8px, -8px 0px",
};

export function SignatureCropperModal({
  open,
  onOpenChange,
  file,
  onCropComplete,
  mode = "signature",
}: SignatureCropperModalProps) {
  const isSignature = mode === "signature";
  const isPhoto = mode === "photo";

  const [selectedRatio, setSelectedRatio] = useState<
    "4:3" | "3:2" | "1:1" | "16:9" | "3:1"
  >(isSignature ? "3:1" : isPhoto ? "1:1" : "4:3");

  // Responsive UI Crop Box Dimensions
  const [cropBoxWidth, setCropBoxWidth] = useState(320);

  useEffect(() => {
    const handleResize = () => {
      const screenWidth = window.innerWidth;
      if (screenWidth < 360) {
        setCropBoxWidth(220);
      } else if (screenWidth < 400) {
        setCropBoxWidth(260);
      } else if (screenWidth < 460) {
        setCropBoxWidth(290);
      } else if (screenWidth >= 1024 && !isPhoto) {
        setCropBoxWidth(360);
      } else if (screenWidth >= 768 && !isPhoto) {
        setCropBoxWidth(330);
      } else {
        setCropBoxWidth(300);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [isPhoto]);

  let cropBoxHeight = Math.round(cropBoxWidth * 0.75); // default 4:3
  if (selectedRatio === "3:1") cropBoxHeight = Math.round(cropBoxWidth / 3);
  else if (selectedRatio === "3:2") cropBoxHeight = Math.round((cropBoxWidth * 2) / 3);
  else if (selectedRatio === "1:1") cropBoxHeight = cropBoxWidth;
  else if (selectedRatio === "16:9") cropBoxHeight = Math.round((cropBoxWidth * 9) / 16);

  const CANVAS_WIDTH = 600;
  const CANVAS_HEIGHT = Math.round(
    cropBoxHeight * (CANVAS_WIDTH / cropBoxWidth),
  );

  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [imageSize, setImageSize] = useState({ width: 0, height: 0 });
  const [baseScale, setBaseScale] = useState(1);
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [removeBackground, setRemoveBackground] = useState(isSignature);

  const imgRef = useRef<HTMLImageElement>(null);
  const dragStart = useRef({ x: 0, y: 0 });
  const initialOffset = useRef({ x: 0, y: 0 });

  // Load the image file as base64 data URL
  useEffect(() => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setImageSrc(reader.result as string);
    };
    reader.readAsDataURL(file);
  }, [file]);

  // Dynamically adjust scale to cover the crop box when image size or crop box dimensions change
  useEffect(() => {
    if (imageSize.width === 0 || imageSize.height === 0) return;
    const scaleX = cropBoxWidth / imageSize.width;
    const scaleY = cropBoxHeight / imageSize.height;
    const initialScale = Math.max(scaleX, scaleY);
    queueMicrotask(() => setBaseScale(initialScale));
  }, [cropBoxHeight, cropBoxWidth, imageSize.width, imageSize.height]);

  const handleImageLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    const naturalWidth = img.naturalWidth;
    const naturalHeight = img.naturalHeight;
    setImageSize({ width: naturalWidth, height: naturalHeight });
    setZoom(1);
    setOffset({ x: 0, y: 0 });
    setRotation(0);
  };

  // Dragging event handlers
  const handleStart = (clientX: number, clientY: number) => {
    setIsDragging(true);
    dragStart.current = { x: clientX, y: clientY };
    initialOffset.current = { ...offset };
  };

  const handleMove = (clientX: number, clientY: number) => {
    if (!isDragging) return;
    const dx = clientX - dragStart.current.x;
    const dy = clientY - dragStart.current.y;
    setOffset({
      x: initialOffset.current.x + dx,
      y: initialOffset.current.y + dy,
    });
  };

  const handleEnd = () => {
    setIsDragging(false);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      handleStart(e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      handleMove(e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    handleStart(e.clientX, e.clientY);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    handleMove(e.clientX, e.clientY);
  };

  const handleReset = () => {
    setZoom(1);
    setOffset({ x: 0, y: 0 });
    setRotation(0);
    setRemoveBackground(isSignature);
    toast.success("Adjustments reset");
  };

  const rotateBy = (delta: number) => {
    setRotation((prev) => {
      const next = prev + delta;
      if (next > 180) return next - 360;
      if (next < -180) return next + 360;
      return next;
    });
  };

  // Perform canvas cropping and output cropped file
  const handleCrop = () => {
    if (!imgRef.current) {
      toast.error("Image not loaded yet");
      return;
    }

    const canvas = document.createElement("canvas");
    canvas.width = CANVAS_WIDTH;
    canvas.height = CANVAS_HEIGHT;
    const ctx = canvas.getContext("2d");

    if (!ctx) {
      toast.error("Failed to generate crop context");
      return;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const S = canvas.width / cropBoxWidth;
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.translate(offset.x * S, offset.y * S);
    ctx.rotate((rotation * Math.PI) / 180);
    ctx.scale(zoom, zoom);

    const drawWidth = imageSize.width * baseScale * S;
    const drawHeight = imageSize.height * baseScale * S;
    ctx.drawImage(
      imgRef.current,
      -drawWidth / 2,
      -drawHeight / 2,
      drawWidth,
      drawHeight,
    );

    if (removeBackground) {
      ctx.setTransform(1, 0, 0, 1, 0, 0);

      const width = canvas.width;
      const height = canvas.height;
      const imgData = ctx.getImageData(0, 0, width, height);
      const data = imgData.data;
      const totalPixels = width * height;

      // 1. Compute perceptual grayscale luminance & histogram for global paper level
      const lum = new Float32Array(totalPixels);
      const hist = new Uint32Array(256);
      for (let i = 0; i < totalPixels; i++) {
        const idx = i * 4;
        const a = data[idx + 3];
        const v =
          a === 0
            ? 255
            : 0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2];
        lum[i] = v;
        hist[Math.min(255, Math.max(0, Math.round(v)))]++;
      }

      // 85th-percentile brightness approximates the paper/background level
      let cumulative = 0;
      const targetCount = totalPixels * 0.85;
      let paperLum = 220;
      for (let b = 0; b < 256; b++) {
        cumulative += hist[b];
        if (cumulative >= targetCount) {
          paperLum = b;
          break;
        }
      }

      // 2. Build summed-area table (integral image) for fast local background estimation
      const stride = width + 1;
      const integral = new Float64Array(stride * (height + 1));
      for (let y = 0; y < height; y++) {
        let rowSum = 0;
        const rowOffset = y * width;
        const intRow = (y + 1) * stride;
        const prevRow = y * stride;
        for (let x = 0; x < width; x++) {
          rowSum += lum[rowOffset + x];
          integral[intRow + x + 1] = integral[prevRow + x + 1] + rowSum;
        }
      }

      // 3. Adaptive local thresholding: removes shadows, colored/gray paper, and uneven lighting
      const radius = 24;
      const lowDelta = 18;
      const highDelta = 46;

      for (let y = 0; y < height; y++) {
        const y1 = Math.max(0, y - radius);
        const y2 = Math.min(height - 1, y + radius);
        const intY1 = y1 * stride;
        const intY2 = (y2 + 1) * stride;

        for (let x = 0; x < width; x++) {
          const x1 = Math.max(0, x - radius);
          const x2 = Math.min(width - 1, x + radius);
          const area = (x2 - x1 + 1) * (y2 - y1 + 1);
          const localMean =
            (integral[intY2 + x2 + 1] -
              integral[intY1 + x2 + 1] -
              integral[intY2 + x1] +
              integral[intY1 + x1]) /
            area;

          const p = y * width + x;
          const idx = p * 4;
          const localBg = Math.max(localMean, paperLum * 0.82);
          const delta = localBg - lum[p];

          if (delta <= lowDelta) {
            // Paper / background / shadow -> pure opaque white (safe for @react-pdf/renderer)
            data[idx] = 255;
            data[idx + 1] = 255;
            data[idx + 2] = 255;
            data[idx + 3] = 255;
          } else if (delta >= highDelta) {
            // Definite signature ink -> crisp dark ink
            data[idx] = 18;
            data[idx + 1] = 24;
            data[idx + 2] = 28;
            data[idx + 3] = 255;
          } else {
            // Smooth anti-aliased edge transition
            const t = (delta - lowDelta) / (highDelta - lowDelta);
            const gray = Math.round(255 - t * (255 - 18));
            data[idx] = gray;
            data[idx + 1] = gray;
            data[idx + 2] = Math.min(255, gray + 4);
            data[idx + 3] = 255;
          }
        }
      }
      ctx.putImageData(imgData, 0, 0);
    }

    canvas.toBlob((blob) => {
      if (!blob) {
        toast.error("Error cropping image");
        return;
      }
      const lastDotIndex = file.name.lastIndexOf(".");
      const baseName =
        lastDotIndex !== -1 ? file.name.substring(0, lastDotIndex) : file.name;
      const pngName = `${baseName}.png`;

      const croppedFile = new File([blob], pngName, { type: "image/png" });
      onCropComplete(croppedFile);
    }, "image/png");
  };

  const renderedWidth = imageSize.width * baseScale;
  const renderedHeight = imageSize.height * baseScale;

  const previewFilter = removeBackground
    ? "grayscale(1) contrast(2.2) brightness(1.15)"
    : "none";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[95vw] max-w-[460px] md:max-w-[780px] lg:max-w-[840px] p-5 sm:p-6 gap-4 sm:gap-5 rounded-2xl bg-white border border-[#1d3840]/15 shadow-2xl overflow-y-auto max-h-[94vh]">
        <DialogHeader className="space-y-1 text-left">
          <DialogTitle className="font-editorial text-xl font-semibold text-[#162d34]">
            {isSignature
              ? "Adjust Signature"
              : isPhoto
                ? "Adjust Passport Photo"
                : "Adjust Document"}
          </DialogTitle>
          <DialogDescription className="text-xs text-[#536c72] leading-relaxed">
            {isSignature
              ? "Drag inside the frame to position your signature, then zoom, rotate, or clean the background."
              : isPhoto
                ? "Drag inside the frame to center your face, then adjust zoom or rotation."
                : "Drag inside the frame to align all four edges of your document, then zoom or rotate."}
          </DialogDescription>
        </DialogHeader>

        {/* Responsive Split: Vertical on Mobile, Horizontal (Left Preview | Right Controls & Actions) on Tablet & Desktop */}
        <div className="grid grid-cols-1 md:grid-cols-[1fr_290px] lg:grid-cols-[1fr_310px] gap-5 md:gap-6 items-stretch">
          {/* Left Side: Viewport & Clean Crop Frame */}
          <div
            style={{
              ...(removeBackground ? checkerboardStyle : {}),
            }}
            className={`relative w-full bg-[#0f1f24] rounded-xl overflow-hidden flex items-center justify-center select-none border border-[#1d3840]/15 ${
              isSignature
                ? "h-[210px] md:h-full md:min-h-[300px]"
                : isPhoto
                  ? "h-[330px] md:h-full md:min-h-[360px]"
                  : "h-[280px] md:h-full md:min-h-[350px]"
            }`}
          >
            {imageSrc ? (
              <div
                className={`absolute inset-0 flex items-center justify-center touch-none ${
                  isDragging ? "cursor-grabbing" : "cursor-grab"
                }`}
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleEnd}
                onMouseLeave={handleEnd}
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleEnd}
              >
                <img
                  ref={imgRef}
                  src={imageSrc}
                  alt={
                    isSignature
                      ? "Signature preview"
                      : isPhoto
                        ? "Photo preview"
                        : "Document preview"
                  }
                  onLoad={handleImageLoad}
                  style={{
                    width: `${renderedWidth}px`,
                    height: `${renderedHeight}px`,
                    transform: `translate(-50%, -50%) translate3d(${offset.x}px, ${offset.y}px, 0) rotate(${rotation}deg) scale(${zoom})`,
                    transformOrigin: "center center",
                    maxWidth: "none",
                    maxHeight: "none",
                    mixBlendMode: removeBackground ? "multiply" : "normal",
                    filter: previewFilter,
                  }}
                  className="absolute left-1/2 top-1/2 select-none pointer-events-none"
                />
              </div>
            ) : (
              <div className="text-[#9ab5ba] text-xs animate-pulse">
                Loading preview…
              </div>
            )}

            {/* Clean Dark Mask & Corner-Bracket Cutout */}
            <div className="absolute inset-0 pointer-events-none flex flex-col">
              <div className="flex-1 bg-[#0b171b]/65 w-full" />
              <div className="flex w-full" style={{ height: `${cropBoxHeight}px` }}>
                <div className="bg-[#0b171b]/65 flex-1" />
                <div
                  style={{
                    width: `${cropBoxWidth}px`,
                    height: `${cropBoxHeight}px`,
                  }}
                  className="border border-white/80 rounded-sm relative shadow-[0_0_0_9999px_rgba(11,23,27,0.65)]"
                >
                  <span className="absolute -top-[2px] -left-[2px] w-3.5 h-3.5 border-t-[3px] border-l-[3px] border-[#e3c582] rounded-tl-xs" />
                  <span className="absolute -top-[2px] -right-[2px] w-3.5 h-3.5 border-t-[3px] border-r-[3px] border-[#e3c582] rounded-tr-xs" />
                  <span className="absolute -bottom-[2px] -left-[2px] w-3.5 h-3.5 border-b-[3px] border-l-[3px] border-[#e3c582] rounded-bl-xs" />
                  <span className="absolute -bottom-[2px] -right-[2px] w-3.5 h-3.5 border-b-[3px] border-r-[3px] border-[#e3c582] rounded-br-xs" />
                </div>
                <div className="bg-[#0b171b]/65 flex-1" />
              </div>
              <div className="flex-1 bg-[#0b171b]/65 w-full" />
            </div>
          </div>

          {/* Right Side: Sliders, Controls & Action Buttons */}
          <div className="flex flex-col justify-between gap-5 md:border-l md:border-[#1d3840]/10 md:pl-6">
            <div className="space-y-4">
              {/* Zoom Slider */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-semibold text-[#162d34]">
                  <span className="flex items-center gap-1.5">
                    <ZoomIn className="w-3.5 h-3.5 text-[#285b63]" aria-hidden="true" />
                    Zoom
                  </span>
                  <span className="text-xs font-mono font-semibold tabular-nums text-[#1d3840] bg-[#edf5f2] px-2 py-0.5 rounded-md">
                    {zoom.toFixed(1)}x
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    aria-label="Zoom out"
                    onClick={() =>
                      setZoom((prev) =>
                        Math.max(0.5, parseFloat((prev - 0.2).toFixed(2))),
                      )
                    }
                    className="p-1.5 rounded-lg text-[#536c72] hover:bg-[#edf5f2] hover:text-[#162d34] transition-colors cursor-pointer shrink-0"
                    title="Zoom Out"
                  >
                    <ZoomOut className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <input
                    type="range"
                    aria-label="Zoom level"
                    min="0.5"
                    max="4"
                    step="0.05"
                    value={zoom}
                    onChange={(e) => setZoom(parseFloat(e.target.value))}
                    className="w-full h-1.5 bg-[#1d3840]/15 rounded-lg appearance-none cursor-pointer accent-[#285b63]"
                  />
                  <button
                    type="button"
                    aria-label="Zoom in"
                    onClick={() =>
                      setZoom((prev) =>
                        Math.min(4, parseFloat((prev + 0.2).toFixed(2))),
                      )
                    }
                    className="p-1.5 rounded-lg text-[#536c72] hover:bg-[#edf5f2] hover:text-[#162d34] transition-colors cursor-pointer shrink-0"
                    title="Zoom In"
                  >
                    <ZoomIn className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Rotation Slider + Quick 90° Turn Buttons */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-semibold text-[#162d34]">
                  <span className="flex items-center gap-1.5">
                    <RotateCw className="w-3.5 h-3.5 text-[#285b63]" aria-hidden="true" />
                    Rotation
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => rotateBy(-90)}
                      className="text-[11px] font-medium text-[#41595f] hover:text-[#162d34] bg-[#faf7f0] hover:bg-[#edf5f2] border border-[#1d3840]/15 px-2 py-0.5 rounded-md cursor-pointer transition-colors"
                      title="Rotate 90° left"
                    >
                      −90°
                    </button>
                    <button
                      type="button"
                      onClick={() => rotateBy(90)}
                      className="text-[11px] font-medium text-[#41595f] hover:text-[#162d34] bg-[#faf7f0] hover:bg-[#edf5f2] border border-[#1d3840]/15 px-2 py-0.5 rounded-md cursor-pointer transition-colors"
                      title="Rotate 90° right"
                    >
                      +90°
                    </button>
                    <span className="text-xs font-mono font-semibold tabular-nums text-[#1d3840] bg-[#edf5f2] px-2 py-0.5 rounded-md min-w-[44px] text-center">
                      {rotation}°
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    aria-label="Rotate counter-clockwise 15 degrees"
                    onClick={() => setRotation((prev) => Math.max(-180, prev - 15))}
                    className="p-1.5 rounded-lg text-[#536c72] hover:bg-[#edf5f2] hover:text-[#162d34] transition-colors cursor-pointer shrink-0"
                    title="Rotate Counter-Clockwise"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <input
                    type="range"
                    aria-label="Rotation angle"
                    min="-180"
                    max="180"
                    step="1"
                    value={rotation}
                    onChange={(e) => setRotation(parseInt(e.target.value, 10))}
                    className="w-full h-1.5 bg-[#1d3840]/15 rounded-lg appearance-none cursor-pointer accent-[#285b63]"
                  />
                  <button
                    type="button"
                    aria-label="Rotate clockwise 15 degrees"
                    onClick={() => setRotation((prev) => Math.min(180, prev + 15))}
                    className="p-1.5 rounded-lg text-[#536c72] hover:bg-[#edf5f2] hover:text-[#162d34] transition-colors cursor-pointer shrink-0"
                    title="Rotate Clockwise"
                  >
                    <RotateCw className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Aspect Ratio Selector */}
              {!isSignature && (
                <div className="space-y-1.5">
                  <span className="block text-xs font-semibold text-[#162d34]">
                    Aspect Ratio
                  </span>
                  <div className="grid grid-cols-4 md:grid-cols-2 gap-2">
                    {(["4:3", "3:2", "1:1", "16:9"] as const).map((ratio) => (
                      <button
                        key={ratio}
                        type="button"
                        onClick={() => setSelectedRatio(ratio)}
                        className={`py-2 text-xs font-semibold tabular-nums rounded-xl border transition-colors cursor-pointer ${
                          selectedRatio === ratio
                            ? "bg-[#1d3840] text-white border-[#1d3840]"
                            : "bg-[#faf7f0]/70 text-[#41595f] border-[#1d3840]/15 hover:bg-[#edf5f2] hover:text-[#162d34]"
                        }`}
                      >
                        {ratio}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Remove Background Toggle (Signature only) */}
              {isSignature && (
                <label
                  htmlFor="remove-bg"
                  className="flex items-center justify-between p-3.5 rounded-xl bg-[#faf7f0]/80 border border-[#1d3840]/12 hover:border-[#285b63]/35 transition-colors cursor-pointer"
                >
                  <div className="space-y-0.5 pr-3">
                    <span className="text-xs font-semibold text-[#162d34] block">
                      Remove Background
                    </span>
                    <p className="text-[11px] text-[#536c72] leading-snug">
                      {removeBackground
                        ? "Auto-removes paper, shadows & colored backgrounds"
                        : "Original image with background preserved"}
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    id="remove-bg"
                    checked={removeBackground}
                    onChange={(e) => setRemoveBackground(e.target.checked)}
                    className="w-4 h-4 rounded border-[#1d3840]/30 accent-[#285b63] cursor-pointer shrink-0"
                  />
                </label>
              )}
            </div>

            {/* Action Buttons: Bottom of Right Column on Tablet/Desktop, Full Row on Mobile */}
            <DialogFooter className="flex flex-col-reverse sm:flex-row md:flex-col gap-2.5 pt-3 border-t border-[#1d3840]/10">
              <div className="flex items-center justify-between gap-2 w-full">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleReset}
                  className="flex-1 md:flex-initial flex items-center justify-center gap-1.5 text-[#41595f] border-[#1d3840]/18 hover:bg-[#edf5f2] hover:text-[#162d34] h-9 px-3 rounded-xl cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </Button>

                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => onOpenChange(false)}
                  className="flex-1 md:flex-initial text-[#536c72] hover:text-[#162d34] hover:bg-[#edf5f2] h-9 px-3.5 rounded-xl cursor-pointer"
                >
                  Cancel
                </Button>
              </div>

              <Button
                type="button"
                size="sm"
                onClick={handleCrop}
                className="w-full bg-[#1d3840] hover:bg-[#162d34] text-white h-10 px-4 rounded-xl font-semibold cursor-pointer"
              >
                Crop &amp; Upload
              </Button>
            </DialogFooter>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
