import Image from "@/components/common/Image";
import { SOCIAL_LINKS } from "@/lib/config";

const ORDER = ["facebook", "twitter", "linkedin", "instagram", "youtube"];

export default function CompanySocials() {
  return (
    <div className="flex h-fit flex-col items-start">
      <div>
        <ul className="mt-4 flex flex-row gap-[0.62rem]">
          {ORDER.map((key) => (
            <li className="h-8 w-8 list-none transition-all duration-300 ease-[ease] hover:[transform:scale(1.3)]" key={key}>
              <a href={SOCIAL_LINKS[key].href} target="_blank" rel="noopener noreferrer">
                <Image src={SOCIAL_LINKS[key].icon} alt={key} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
