import { FaArrowRightLong, FaArrowLeftLong } from "react-icons/fa6";
import ButtonLoader from "./loader/Loader";

// Shared button styles (from tulas_rev). The variant names are kept so the
// guide's examples work as written: "orange" means the brand colour, which
// for TIS is `primary` (#b90124).
const baseClass = `text-center focus:outline-hidden transition
 duration-300 hover:opacity-70 disabled:opacity-60 disabled:cursor-not-allowed inline-flex
  items-center justify-center gap-2 `;

const buttonConfig = {
  base: "",
  orange: "bg-primary text-white p-2 md:py-3 md:px-4 text-sm md:text-base font-bold rounded-md md:rounded-xl",
  orange_b:
    "border-2 p-2 md:px-6 md:py-4 border-primary text-primary rounded-xl hover:-translate-y-0.5 hover:text-white hover:shadow-[0_10px_28px_rgba(185,1,36,0.4)] hover:bg-primary",
  orange_anim:
    "bg-primary text-white px-3 py-2 sm:py-4 sm:px-6 text-sm sm:text-base font-bold rounded-md md:rounded-xl hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(185,1,36,0.4)]",
  white: "bg-white text-black p-2 md:py-3 md:px-4 font-bold rounded-md md:rounded-xl",
  white_outline: "border  border-white p-2 md:py-3 md:px-6 rounded-md md:rounded-xl text-white",
  white_outline_b2:
    "border-2 border-white/50  hover:border-white text-white px-3 py-1 md:py-2.5 md:px-6 rounded-xl ",
  white_outline_anim:
    "border-2 border-white/50 hover:border-white text-white px-3 py-1 md:py-2.5 md:px-6 rounded-md md:rounded-xl hover:-translate-y-0.5 text-xs md:text-base",
  black_anim:
    "border-2 border-black1 bg-black1 text-white py-4 px-6 rounded-xl hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(0,0,0,0.3)]",
  borderPillLightOrange: `border border-primary/10
       gap-2.5 rounded-full px-3 py-1 font-bold text-[10px] text-primary uppercase bg-primary/5`,
  text_link: "text-primary font-bold text-sm hover:underline",
};

export const Button = ({
  children,
  variant = "base",
  loader = false,
  useImage,
  showLoader = true,
  className = "",
  ...props
}) => {
  const styles = buttonConfig[variant];

  return (
    <button
      {...props}
      disabled={loader || props.disabled}
      className={`${!loader ? "cursor-pointer" : ""} ${baseClass} ${styles} ${className}`}
    >
      {showLoader && loader ? (
        <ButtonLoader />
      ) : (
        <>
          {useImage === "left" && <FaArrowLeftLong />}
          {children}
          {useImage === "right" && <FaArrowRightLong />}
        </>
      )}
    </button>
  );
};

export const LinkButton = ({
  href,
  children,
  variant = "base",
  useImage,
  className = "",
  target,
  ...props
}) => {
  const styles = buttonConfig[variant];

  return (
    <a
      {...props}
      href={href}
      target={target}
      rel={target === "_blank" ? "noopener noreferrer" : undefined}
      className={`inline-flex cursor-pointer items-center justify-center gap-2 transition duration-300 text-center ${styles} ${className}`}
    >
      {useImage === "left" && <FaArrowLeftLong className="shrink-0" />}
      {children}
      {useImage === "right" && <FaArrowRightLong className="shrink-0" />}
    </a>
  );
};
