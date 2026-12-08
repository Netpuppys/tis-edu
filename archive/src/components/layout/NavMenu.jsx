"use client";

import { Fragment, useState } from "react";
import { IoAddSharp } from "react-icons/io5";
import { FaLongArrowAltRight } from "react-icons/fa";
import Image from "@/components/common/Image";
import PhotoGridItem from "@/components/layout/PhotoGridItem";
import MobileNestedLinks from "@/components/layout/MobileNestedLinks";
import { useMobile } from "@/context/MobileContext";
import { useUtmParams } from "@/context/UtmContext";
import { NAV_MENU, NAV_MENU_PROMOS } from "@/lib/data/navigation";
import "@/styles/layout/nav-menu.css";

// Desktop: second column listing the links of the selected section.
function NestedLinks({ navlinks, onClose }) {
  const [expanded, setExpanded] = useState(false);
  const utmParams = useUtmParams();
  return (
    <div className="nested-links-div">
      <div className="content">
        <button className="close-btn" onClick={onClose} aria-label="Close">
          <Image src="/common/icons/close.svg" className="close-icon" alt="" />
        </button>
        <ul>
          {navlinks.map((item) => (
            <Fragment key={item.linkTo}>
              <div className="link-item" onClick={() => setExpanded((prev) => !prev)}>
                <a href={`${item.linkTo}${utmParams}`} className="links">
                  {item.title}
                  {item.nestedLinks?.length > 0 && <IoAddSharp className="expand-icon" />}
                </a>
                {item.nestedLinks?.length > 0 && expanded && (
                  <div className="nested-links-dropdown">
                    {item.nestedLinks.map((nested) => (
                      <a key={nested.linkTo} href={`${nested.linkTo}${utmParams}`} className="super-nested-link-item">
                        -{nested.title}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </Fragment>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function NavMenu({ handleMenuBtn }) {
  const { isMobile } = useMobile();
  const [nestedLinksVisible, setNestedLinksVisible] = useState(false);
  const [activeLink, setActiveLink] = useState();
  const utmParams = useUtmParams();
  const activeSection = NAV_MENU[activeLink];

  const openSection = (index) => {
    setNestedLinksVisible(true);
    setActiveLink(index);
  };

  return (
    <div className="nav-menu-main-div">
      <div className="left-div">
        {isMobile && nestedLinksVisible ? (
          <MobileNestedLinks
            title={activeSection.title}
            navlinks={activeSection.nestedLinks}
            setNestedLinksVisible={setNestedLinksVisible}
          />
        ) : (
          <>
            <ul>
              <li className="listed-item-home">
                <a href={`/${utmParams}`} onClick={handleMenuBtn} className="listed-item">
                  Home
                </a>
              </li>
              {NAV_MENU.map((item, index) => (
                <li key={item.title} className={activeLink === index ? "active" : ""}>
                  <p onClick={() => openSection(index)} className="listed-item">
                    {item.title}
                    <FaLongArrowAltRight className="arrow-icon" />
                  </p>
                </li>
              ))}
            </ul>
            {!isMobile && nestedLinksVisible && (
              <NestedLinks navlinks={activeSection.nestedLinks} onClose={() => setNestedLinksVisible(false)} />
            )}
          </>
        )}
      </div>
      <div style={{ opacity: nestedLinksVisible ? 0.3 : 1 }} className="right-div">
        <div className="promo-div">
          <div className="photo-grid">
            {NAV_MENU_PROMOS.map((promo) => (
              <div className="photo-div" key={promo.path}>
                <PhotoGridItem image={promo.image} path={promo.path} title={promo.title} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
