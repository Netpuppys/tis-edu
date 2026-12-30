"use client";

import { useUtmParams } from "@/context/UtmContext";

export default function FooterLinks({ links }) {
  const utmParams = useUtmParams();
  return (
    <div className="flex w-full flex-col gap-2 max-[601px]:h-0 max-[601px]:w-0 max-[601px]:overflow-scroll max-[601px]:pl-4">
      {links.map((item) => (
        <li className="m-0 list-none" key={item.linkTo}>
          <a className="text-white no-underline" href={`${item.linkTo}${utmParams}`}>
            <h5 className="m-0 cursor-pointer font-['Exo',sans-serif] text-[1rem] leading-[1.7rem] font-normal not-italic text-white capitalize hover:text-[#EFEFEF]">{item.linkName}</h5>
          </a>
        </li>
      ))}
    </div>
  );
}
