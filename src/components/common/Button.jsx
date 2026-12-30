import { FaArrowRightLong, FaArrowLeftLong } from "react-icons/fa6";
import ButtonLoader from "./loader/Loader";

const baseClass = `text-center focus:outline-hidden transition
 duration-300 hover:opacity-70 disabled:opacity-60 disabled:cursor-not-allowed inline-flex
  items-center justify-center gap-2 `;

const buttonConfig = {
  base: "",
  red:'py-2.5 pl-5.5 pr-8 text-xs text-white bg-primary hover:bg-dark-red font-semibold uppercase tracking-widest [clip-path:polygon(0_0,100%_0,calc(100%-14px)_50%,100%_100%,0_100%)]',
  white:'py-2.5 pl-5.5 pr-8 text-xs text-primary bg-paper hover:bg-white font-semibold uppercase tracking-widest [clip-path:polygon(0_0,100%_0,calc(100%-14px)_50%,100%_100%,0_100%)]',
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
