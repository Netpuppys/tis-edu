"use client";

import { useUtmParams } from "@/context/UtmContext";
import "@/styles/layout/footer-links.css";

export default function FooterLinks({ links }) {
  const utmParams = useUtmParams();
  return (
    <div className="footerlinks-container">
      {links.map((item) => (
        <li className="footerlinks-link" key={item.linkTo}>
          <a href={`${item.linkTo}${utmParams}`}>
            <h5 className="footerlinks-link-name">{item.linkName}</h5>
          </a>
        </li>
      ))}
    </div>
  );
}
