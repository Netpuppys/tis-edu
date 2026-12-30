// Animated "next" arrow used by the parent-review carousels: two bars form the
// chevron, and a red fill slides along them on hover.
const BAR =
  "absolute -left-[5px] top-1/2 h-1 w-full bg-[#60bab1] after:absolute after:top-0 after:h-full after:bg-[#b90124] after:content-[''] after:transition-all after:duration-150 after:ease-[ease]";

export default function ReviewArrow({ onClick }) {
  return (
    <div
      onClick={onClick}
      className="group/arrow absolute top-1/2 left-1/2 h-10 w-[30px] cursor-pointer [transform:translateX(-50%)_translateY(-50%)] [transition:transform_0.1s] active:[transform:translateX(-50%)_translateY(-50%)_scale(0.9)]"
    >
      <div className={`${BAR} origin-bottom-right [transform:rotate(45deg)] after:right-0 after:left-full after:delay-0 group-hover/arrow:after:left-0 group-hover/arrow:after:delay-150`}></div>
      <div className={`${BAR} origin-top-right [transform:rotate(-45deg)] after:right-full after:left-0 after:delay-150 group-hover/arrow:after:right-0 group-hover/arrow:after:delay-0`}></div>
    </div>
  );
}
