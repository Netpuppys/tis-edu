import Image from "@/components/common/Image";

export const HEADING_CLASS =
  "text-[clamp(10px,7vw,50px)] w-fit mx-auto md:text-[clamp(10px,2.5vw,50px)] text-center font-bold font-[Mirador800]";
export const LINE_CLASS = "ml-auto w-fit max-w-[60%]";

/**
 * Section title with the signature yellow doodle underline.
 *
 *   <SectionHeading>
 *     ATL <span className="text-[#b90124]">Objectives</span>
 *   </SectionHeading>
 *
 * `as` picks the heading level (h2 by default) — keep one h1 per page.
 */
export default function SectionHeading({
  as: Tag = "h2",
  className = HEADING_CLASS,
  lineClassName = LINE_CLASS,
  children,
  ...props
}) {
  return (
    <Tag className={className} {...props}>
      {children}
      <Image className={lineClassName} src="/common/doodles/line-img.webp" alt="" />
    </Tag>
  );
}
