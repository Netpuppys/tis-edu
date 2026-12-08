"use client";

import { useState } from "react";
import { IoAddSharp } from "react-icons/io5";
import { FaLongArrowAltLeft } from "react-icons/fa";
import { useUtmParams } from "@/context/UtmContext";
import "@/styles/layout/mobile-nested-links.css";

// Mobile: replaces the section list with the links of the selected section.
export default function MobileNestedLinks({ title, navlinks, setNestedLinksVisible }) {
  const [expanded, setExpanded] = useState(false);
  const utmParams = useUtmParams();
  return (
    <div className="mobile-nested-links-div">
      <div className="content">
        <button className="close-btn" onClick={() => setNestedLinksVisible(false)}>
          <FaLongArrowAltLeft className="left-arrow" />
          <p className="text">main menu</p>
        </button>
        <p className="title">{title}</p>
        <ul className="list">
          {navlinks.map((item) => (
            <li key={item.linkTo} className="link-item" onClick={() => setExpanded((prev) => !prev)}>
              <a href={`${item.linkTo}${utmParams}`} className="links">
                {item.title}
                {item.nestedLinks?.length > 0 && <IoAddSharp className="expand-icon" />}
              </a>
              {item.nestedLinks?.length > 0 && expanded && (
                <div className="nested-links-dropdown">
                  {item.nestedLinks.map((nested) => (
                    <a href={`${nested.linkTo}${utmParams}`} key={nested.linkTo} className="super-nested-link-item">
                      -{nested.title}
                    </a>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
