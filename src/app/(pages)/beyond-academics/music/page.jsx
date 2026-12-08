import { pageMetadata } from "@/lib/seo";
import MusicClient from "./MusicClient";

export const metadata = pageMetadata({
  title: "Music Programme",
  description:
    "Discover the music programme at Tulas International School, Dehradun, nurturing student talent through vocal and instrumental training.",
  path: "/beyond-academics/music/",
});

export default function MusicPage() {
  return <MusicClient />;
}
