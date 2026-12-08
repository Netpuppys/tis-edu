// Small white spinner shown inside a <Button> while it is loading.
// tulas_rev styles this with loader.css; here it is plain Tailwind
// (animate-spin is the same 1s linear rotation), and it avoids clashing with
// the site's existing `.loader` class (the three-dot loader in globals.css).
export default function ButtonLoader() {
  return (
    <span
      aria-hidden="true"
      className="box-border inline-block size-[25px] animate-spin rounded-full border-t-3 border-r-3 border-t-white border-r-transparent"
    />
  );
}
