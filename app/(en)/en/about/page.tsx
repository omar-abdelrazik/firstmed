import View, { meta } from "@/views/About";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("en", "about", meta("en"));

export default function Page() {
  return <View lang="en" />;
}
