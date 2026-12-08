import Image from "@/components/common/Image";
import { SOCIAL_LINKS } from "@/lib/config";
import "@/styles/layout/company-socials.css";

const ORDER = ["facebook", "twitter", "linkedin", "instagram", "youtube"];

export default function CompanySocials() {
  return (
    <div className="cmpny-socials-container">
      <div className="cmpny-social-btns">
        <ul className="cmpny-socials-btns-list">
          {ORDER.map((key) => (
            <li className="cmpny-socials-btns-item" key={key}>
              <a href={SOCIAL_LINKS[key].href} target="_blank" rel="noopener noreferrer" className="cmpny-socials-btns-link">
                <Image src={SOCIAL_LINKS[key].icon} className="cmpny-socials-btns-logo" alt={key} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
