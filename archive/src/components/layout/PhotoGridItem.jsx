"use client";

import Image from "@/components/common/Image";
import { useUtmParams } from "@/context/UtmContext";
import "@/styles/layout/photo-grid-item.css";

export default function PhotoGridItem({ image, title, path }) {
  const utmParams = useUtmParams();
  return (
    <div className="navmenu-photo-grid-item">
      <a href={`${path}${utmParams}`}>
        <Image src={image} className="image" alt={title} />
        <p className="title">{title}</p>
      </a>
    </div>
  );
}
