"use client";

import { useRef, useState } from "react";
import { ImagePlus, Loader2, X } from "lucide-react";

type CloudinaryImageUploadProps = {
  inputName?: string;
  initialImageUrl?: string | null;
  label?: string;
};

type CloudinaryUploadResponse = {
  secure_url: string;
  public_id: string;
};

export function CloudinaryImageUpload({
  inputName = "image_url",
  initialImageUrl = "",
  label = "Food Image",
}: CloudinaryImageUploadProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [imageUrl, setImageUrl] = useState(initialImageUrl ?? "");
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function uploadFile(file: File) {
    setUploading(true);
    setError(null);

    try {
      const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
      const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;

      if (!cloudName || !uploadPreset) {
        throw new Error("Cloudinary environment variables are missing.");
      }

      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", uploadPreset);
      formData.append("folder", "foodhub/menu");

      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
        {
          method: "POST",
          body: formData,
        }
      );

      if (!response.ok) {
        const errorResponse = await response.json().catch(() => null);

        throw new Error(
          errorResponse?.error?.message || "Image upload failed."
        );
      }

      const data = (await response.json()) as CloudinaryUploadResponse;

      setImageUrl(data.secure_url);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong while uploading."
      );
    } finally {
      setUploading(false);
    }
  }

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
      setError("Only JPG, PNG, and WEBP images are allowed.");
      return;
    }

    const maxSize = 5 * 1024 * 1024;

    if (file.size > maxSize) {
      setError("Image must be 5MB or smaller.");
      return;
    }

    uploadFile(file);
  }

  function clearImage() {
    setImageUrl("");
    setError(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  return (
    <div>
      <input type="hidden" name={inputName} value={imageUrl} />

      <label className="text-sm font-bold text-gray-700">{label}</label>

      <div className="mt-2 rounded-3xl border border-dashed border-orange-200 bg-orange-50/50 p-4">
        {imageUrl ? (
          <div className="space-y-4">
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-orange-50 via-white to-orange-50 p-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={imageUrl}
                alt="Uploaded food image"
                className="h-56 w-full rounded-xl object-contain"
              />

              <button
                type="button"
                onClick={clearImage}
                className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-gray-700 shadow hover:bg-red-50 hover:text-red-600"
              >
                <X size={18} />
              </button>
            </div>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
              className="rounded-2xl bg-orange-500 px-5 py-3 text-sm font-extrabold text-white hover:bg-orange-600 disabled:opacity-70"
            >
              {uploading ? "Uploading..." : "Replace Image"}
            </button>

            <p className="break-all text-xs font-semibold text-gray-500">
              {imageUrl}
            </p>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
            className="flex min-h-[180px] w-full flex-col items-center justify-center rounded-2xl bg-white px-6 py-8 text-center transition hover:bg-orange-50 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {uploading ? (
              <>
                <Loader2 className="animate-spin text-orange-500" size={30} />
                <p className="mt-4 text-sm font-extrabold text-gray-700">
                  Uploading image...
                </p>
              </>
            ) : (
              <>
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-100 text-orange-600">
                  <ImagePlus size={28} />
                </div>

                <p className="mt-4 text-sm font-extrabold text-gray-800">
                  Upload food image
                </p>

                <p className="mt-1 text-xs font-semibold text-gray-500">
                  JPG, PNG or WEBP. Maximum 5MB.
                </p>
              </>
            )}
          </button>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleFileChange}
          className="hidden"
        />

        {error && (
          <div className="mt-4 rounded-2xl border border-red-100 bg-red-50 px-4 py-3">
            <p className="text-sm font-bold text-red-600">{error}</p>
          </div>
        )}
      </div>
    </div>
  );
}
