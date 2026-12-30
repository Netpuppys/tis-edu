"use client";

import { useSyncExternalStore } from "react";

import { Button } from "@/components/common/Button";
import Image from "@/components/common/Image";

/* Picture slot: shows an image, lets an editor replace or remove it (kept in this browser) */
const SLOT_EVENT = "tis-img";
const subscribeSlots = (notify) => {
  window.addEventListener(SLOT_EVENT, notify);
  return () => window.removeEventListener(SLOT_EVENT, notify);
};

const saveSlot = (id, value) => {
  try {
    localStorage.setItem(`tis-img:${id}`, value);
  } catch {
    return;
  }
  window.dispatchEvent(new Event(SLOT_EVENT));
};

const uploadSlot = async (id, file) => {
  if (!file) return;
  const bitmap = await createImageBitmap(file);
  const ratio = Math.min(1, 1200 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = bitmap.width * ratio;
  canvas.height = bitmap.height * ratio;
  canvas.getContext("2d").drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  saveSlot(id, canvas.toDataURL("image/jpeg", 0.82));
};

export const ImageSlot = ({ id, src = "", tag, fallback, className = "" }) => {
  const stored = useSyncExternalStore(
    subscribeSlots,
    () => localStorage.getItem(`tis-img:${id}`),
    () => null,
  );
  const value = stored ?? src;
  return (
    <div
      className={`group/slot relative overflow-hidden bg-cream ${className}`}
    >
      {value ? (
        <Image
          src={value}
          alt=""
          fill
          sizes="(max-width: 767px) 60vw, 40vw"
          className="object-cover"
        />
      ) : (
        <>
          {fallback && (
            <span
              aria-hidden="true"
              style={{ backgroundImage: `url("${fallback}")` }}
              className="absolute inset-0 hidden bg-cover bg-center max-md:block"
            />
          )}
          <span
            className={`absolute inset-0 grid place-items-center text-[11px] uppercase tracking-widest text-muted ${fallback ? "max-md:hidden" : ""}`}
          >
            Add image
          </span>
        </>
      )}
      {tag && (
        <span className="absolute bottom-2 left-2 bg-paper px-2 py-1 text-[10px] font-semibold uppercase tracking-[.08em] text-primary">
          {tag}
        </span>
      )}
      <input
        type="file"
        accept="image/*"
        aria-label="Add image"
        onChange={(event) => uploadSlot(id, event.target.files[0])}
        className={`absolute inset-0 cursor-pointer opacity-0 ${fallback ? "max-md:hidden" : ""}`}
      />
      {value && (
        <Button
          type="button"
          aria-label="Remove image"
          onClick={() => saveSlot(id, "")}
          className="absolute! right-2 top-2 size-7 rounded-full bg-black/60 text-white opacity-0 group-hover/slot:opacity-100 focus-visible:opacity-100"
        >
          ×
        </Button>
      )}
    </div>
  );
};
