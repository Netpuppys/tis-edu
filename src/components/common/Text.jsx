/**
 * Shared typography. Variants set family, size and leading only, so colour and
 * spacing stay with the caller. Heading variants use `--font-heading` (set it
 * on a page wrapper). Override a variant's own property with `!`.
 *
 *   <Text as="h2" variant="title" className="text-primary">Heading</Text>
 */
const HEADING = "font-(family-name:--font-heading,serif)";

const variants = {
  base: "",
  title: `${HEADING} text-[clamp(30px,4vw,58px)] uppercase leading-[1.1] tracking-[.045em] max-[761px]:text-[clamp(34px,8.8vw,40px)] max-[761px]:leading-[1.08]`,
  display: `${HEADING} text-[clamp(34px,4.4vw,62px)] leading-[1.02] max-[761px]:text-[clamp(34px,8.8vw,40px)]`,
  cardTitle: `${HEADING} text-[clamp(19px,1.7vw,23px)] leading-[1.2]`,
  subtitle: `${HEADING} text-[clamp(23px,2.2vw,30px)] uppercase leading-[1.15]`,
  lead: "text-[clamp(16px,1.25vw,20px)] leading-[1.55]",
  body: "text-[clamp(15px,1.12vw,18px)] leading-[1.6]",
  small: "text-[13px] leading-[1.5]",
};

export default function Text({ as: Tag = "p", variant = "base", className = "", ...props }) {
  return <Tag {...props} className={`${variants[variant]} ${className}`.trim()} />;
}
