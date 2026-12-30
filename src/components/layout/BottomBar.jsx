import CompanySocials from "@/components/layout/CompanySocials";
import Copyright from "@/components/layout/Copyright";

// Shared with the mobile footer (src/app/footer.jsx).
export const BOTTOM_BAR =
  "box-border -mt-[4%] flex w-full flex-col items-center justify-end max-[769px]:mt-0 max-[769px]:px-10";

export default function BottomBar() {
  return (
    <div className={BOTTOM_BAR}>
      <Copyright />
      <CompanySocials />
    </div>
  );
}
