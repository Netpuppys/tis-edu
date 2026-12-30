export default function FadeUp({
  children,
  delay = 0,
  className = "",
  as: Component = "div",
}) {
  return (
    <Component
      className={`cc-fade-up ${className}`}
      style={{
        animationDelay: `${delay}s`,
      }}
    >
      {children}
    </Component>
  );
}
