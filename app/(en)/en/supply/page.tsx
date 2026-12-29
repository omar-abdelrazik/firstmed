import View, { meta } from "@/views/Buyers";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("en", "supply", meta("en"));

export default function Page() {
  return <View lang="en" />;
}
