"use client";

import { useCallback, useState, useRef } from "react";
import { cn } from "@/lib/utils";
import { formatFileSize } from "@/lib/utils";
import { Upload, X, Image as ImageIcon, FileWarning } from "lucide-react";

interface FileUploadProps {
  accept?: string;
  maxSize?: number; // bytes
  onFileSelect: (file: File) => void;
  onFileClear?: () => void;
  label?: string;
  hint?: string;
  error?: string;
  preview?: string | null;
  className?: string;
  disabled?: boolean;
  id?: string;
}

function FileUpload({
  accept = "image/*",
  maxSize = 5 * 1024 * 1024,
  onFileSelect,
  onFileClear,
  label,
  hint,
  error: externalError,
  preview,
  className,
  disabled = false,
  id = "file-upload",
}: FileUploadProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const [internalError, setInternalError] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(preview ?? null);
  const inputRef = useRef<HTMLInputElement>(null);

  const error = externalError || internalError;

  const validateFile = useCallback(
    (file: File): boolean => {
      setInternalError(null);

      if (maxSize && file.size > maxSize) {
        setInternalError(`File too large. Maximum size: ${formatFileSize(maxSize)}`);
        return false;
      }

      if (accept && accept !== "*") {
        const acceptedTypes = accept.split(",").map((t) => t.trim());
        const isAccepted = acceptedTypes.some((type) => {
          if (type.endsWith("/*")) {
            return file.type.startsWith(type.replace("/*", "/"));
          }
          return file.type === type || file.name.endsWith(type);
        });
        if (!isAccepted) {
          setInternalError(`File type not supported. Accepted: ${accept}`);
          return false;
        }
      }

      return true;
    },
    [accept, maxSize]
  );

  const handleFile = useCallback(
    (file: File) => {
      if (!validateFile(file)) return;

      // Create preview for images
      if (file.type.startsWith("image/")) {
        const url = URL.createObjectURL(file);
        setPreviewUrl(url);
      }

      onFileSelect(file);
    },
    [validateFile, onFileSelect]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragOver(false);
      if (disabled) return;
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [disabled, handleFile]
  );

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) handleFile(file);
      // Reset input so the same file can be selected again
      e.target.value = "";
    },
    [handleFile]
  );

  const handleClear = useCallback(() => {
    setPreviewUrl(null);
    setInternalError(null);
    onFileClear?.();
  }, [onFileClear]);

  return (
    <div className={cn("w-full", className)}>
      {label && (
        <label className="block text-sm font-medium text-[var(--color-text)] mb-1.5">
          {label}
        </label>
      )}

      {previewUrl ? (
        <div className="relative group rounded-lg overflow-hidden border border-[var(--color-border)] bg-[var(--color-bg-muted)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={previewUrl}
            alt="Preview"
            className="w-full h-40 object-contain p-2"
          />
          <button
            type="button"
            onClick={handleClear}
            className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/60 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/80"
            aria-label="Remove file"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div
          role="button"
          tabIndex={0}
          onDragOver={(e) => {
            e.preventDefault();
            if (!disabled) setIsDragOver(true);
          }}
          onDragLeave={() => setIsDragOver(false)}
          onDrop={handleDrop}
          onClick={() => !disabled && inputRef.current?.click()}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              inputRef.current?.click();
            }
          }}
          className={cn(
            "flex flex-col items-center justify-center gap-2 p-8 rounded-lg border-2 border-dashed transition-all duration-200 cursor-pointer",
            "border-[var(--color-border)] hover:border-[var(--color-primary)] hover:bg-[var(--color-primary-subtle)]",
            isDragOver && "border-[var(--color-primary)] bg-[var(--color-primary-subtle)]",
            error && "border-[var(--color-error)]",
            disabled && "opacity-50 cursor-not-allowed"
          )}
        >
          <div className="w-12 h-12 rounded-xl bg-[var(--color-bg-muted)] flex items-center justify-center">
            {error ? (
              <FileWarning className="w-6 h-6 text-[var(--color-error)]" />
            ) : (
              <Upload className="w-6 h-6 text-[var(--color-text-muted)]" />
            )}
          </div>
          <div className="text-center">
            <p className="text-sm font-medium text-[var(--color-text)]">
              Drop file here or{" "}
              <span className="text-[var(--color-primary)]">browse</span>
            </p>
            <p className="text-xs text-[var(--color-text-muted)] mt-1">
              Max {formatFileSize(maxSize)}
            </p>
          </div>
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        id={id}
        accept={accept}
        onChange={handleChange}
        className="hidden"
        disabled={disabled}
      />

      {error && (
        <p className="mt-1.5 text-xs text-[var(--color-error)]">{error}</p>
      )}
      {hint && !error && (
        <p className="mt-1.5 text-xs text-[var(--color-text-muted)]">{hint}</p>
      )}
    </div>
  );
}

export { FileUpload };
export type { FileUploadProps };
