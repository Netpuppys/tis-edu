import React from "react";

const baseClass = `
max-w-[2000px]
 mx-auto
`;

export const containerConfig = {
  bare: "",
  base: `
    px-4 lg:px-8
  `,
  padding1: `
    px-4 py-5 lg:py-7
    lg:px-14
  `,
  padding2: `
    px-4 py-10 lg:py-14
    lg:px-14
  `,
};

export const Container = ({
  children,
  className = "",
  variant = "padding1",
  ...props
}) => {
  const styles = containerConfig[variant];
  // "bare" renders the element with only the className passed in.
  const classes =
    variant === "bare" ? className : `${baseClass} ${styles} ${className}`;

  return (
    <div {...props} className={classes}>
      {children}
    </div>
  );
};
