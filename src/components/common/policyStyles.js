// Shared Tailwind classes for the policy pages (privacy, terms, disclaimer).

// Page title; the <span> part is red and its doodle image sits underneath.
export const POLICY_HEADING =
  "block pt-12 pr-0 pb-0 pl-0 text-center font-[Mirador800] text-[45px] leading-[normal] font-black text-black upto-1550:text-[40px] upto-768:text-[20px] [&_span]:text-[#b90124] [&_img]:ml-[50%] [&_img]:block [&_img]:w-1/5 upto-768:[&_img]:w-2/5";

// Red-bordered box around the text.
export const POLICY_BOX =
  "mx-auto mb-12 w-3/4 rounded-[20px] border-3 border-[#b90124] upto-768:w-[95%]";

// Body text; <span>s are the bold section titles.
export const POLICY_TEXT =
  "p-12 font-['PF_din_Display'] text-[27px] leading-[35px] font-extralight tracking-[0.03em] text-black upto-1550:text-[24px] upto-768:p-4 upto-768:text-[15px] upto-768:leading-[20px] [&_span]:font-['PF_din_Display'] [&_span]:text-[32px] [&_span]:leading-[35px] [&_span]:font-black [&_span]:tracking-[0.03em] [&_span]:text-black upto-1550:[&_span]:text-[27px] upto-768:[&_span]:text-[18px] upto-768:[&_span]:leading-[20px]";
