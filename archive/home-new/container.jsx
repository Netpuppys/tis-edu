import { Text } from "@/components/common/Text";

const PILL = "text-xs font-bold uppercase tracking-wider";

/* Pattern 1: solid label pill, title with an italic highlight, paragraph */
export const SecHeader = ({
  label,
  title,
  highlight,
  para,
  useCenter = false,
  useFlex = false,
  removeBr = false,
  changeColor = false, // light text for red or dark backgrounds
  titleColor,
  headingAs = "h2",
  variant = "R56_64",
  weight = "regular",
  paraVariant = "R20_28",
  className = "",
  titleClassName = "",
  highlightClassName = changeColor ? "text-cream" : "",
  paraClassName = changeColor ? "text-white!" : "text-muted!",
  ...props
}) => {
  const isRow = useFlex && !useCenter;
  const layout = useCenter
    ? "flex-col items-center gap-3 text-center"
    : useFlex
      ? "flex-col gap-6 md:flex-row md:items-center md:justify-between"
      : "flex-col items-start gap-3";

  return (
    <header {...props} className={`flex min-w-0 ${layout} ${className}`}>
      <div className={`w-full min-w-0 ${isRow ? "md:flex-1" : ""}`}>
        {label && (
          <span
            className={`mb-3 inline-block rounded-full px-4 py-1 ${PILL} ${
              changeColor
                ? "bg-white text-primary"
                : "bg-linear-135 from-dark-red to-primary text-white"
            }`}
          >
            {label}
          </span>
        )}
        <Text
          as={headingAs}
          variant={variant}
          weight={weight}
          color={titleColor || (changeColor ? "white" : "primary")}
          className={titleClassName}
        >
          {title}
          {highlight && (
            <>
              {removeBr ? " " : <br />}
              <em className={highlightClassName}>{highlight}</em>
            </>
          )}
        </Text>
      </div>
      {para && (
        <Text
          as="div"
          variant={paraVariant}
          className={`w-full min-w-0 max-md:text-base! ${useCenter ? "max-w-4xl" : ""} ${isRow ? "md:flex-[0_1_45%]" : ""} ${paraClassName}`}
        >
          {para}
        </Text>
      )}
    </header>
  );
};

/* Pattern 2: two-part label pill, gradient highlight, underline, paragraph */
export const SecHeader2 = ({
  label = "",
  splitLabel = false, // splits `label` at its first space
  labelFirst,
  labelRest,
  title,
  highlight,
  afterTitle,
  para,
  useCenter = false,
  useCenterMob = false,
  removeBr = false,
  changeColor = false, // light text for red or dark backgrounds
  gradientFrom = changeColor ? "from-gold" : "from-primary",
  gradientTo = changeColor ? "to-cream" : "to-dark-red",
  headingAs = "h2",
  variant = "R56_64",
  weight = "regular",
  paraVariant = "R20_28",
  className = "",
  titleClassName = "",
  paraClassName = changeColor ? "text-white!" : "text-muted!",
  ...props
}) => {
  const space = splitLabel ? label.indexOf(" ") : -1;
  const first = labelFirst ?? (space < 0 ? label : label.slice(0, space));
  const rest = labelRest ?? (space < 0 ? "" : label.slice(space + 1));
  const gradient = `bg-linear-to-r ${gradientFrom} ${gradientTo}`;
  const layout = useCenter
    ? "items-center text-center"
    : useCenterMob
      ? "items-center text-center md:items-start md:text-left"
      : "items-start text-left";

  return (
    <header
      {...props}
      className={`flex min-w-0 flex-col gap-3 ${layout} ${className}`}
    >
      {(first || rest) && (
        <div
          className={`inline-flex overflow-hidden rounded-full border-2 border-white shadow-md ${PILL}`}
        >
          {first && (
            <span className="bg-dark-red px-2.5 py-1 text-white md:px-4 md:py-1.5">
              {first}
            </span>
          )}
          {rest && (
            <span
              className={`px-2.5 py-1 md:px-4 md:py-1.5 ${gradient} ${changeColor ? "text-ink" : "text-white"}`}
            >
              {rest}
            </span>
          )}
        </div>
      )}
      <Text
        as={headingAs}
        variant={variant}
        weight={weight}
        color={changeColor ? "white" : "black1"}
        className={`w-full ${titleClassName}`}
      >
        {title}
        {highlight && (
          <>
            {removeBr ? " " : <br />}
            <em className={`bg-clip-text pr-1 text-transparent ${gradient}`}>
              {highlight}
            </em>
          </>
        )}
        {afterTitle}
      </Text>
      <span
        aria-hidden="true"
        className={`hidden h-1.5 w-20 rounded-full md:block ${gradient}`}
      />
      {para && (
        <Text
          as="div"
          variant={paraVariant}
          className={`w-full min-w-0 max-w-4xl max-md:text-base! ${paraClassName}`}
        >
          {para}
        </Text>
      )}
    </header>
  );
};
