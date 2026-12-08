import CompanySocials from "@/components/layout/CompanySocials";
import Copyright from "@/components/layout/Copyright";
import "@/styles/layout/bottom-bar.css";

export default function BottomBar() {
  return (
    <div className="bottom-bar">
      <Copyright />
      <CompanySocials />
    </div>
  );
}
