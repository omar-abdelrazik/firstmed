import View, { meta } from "@/views/Supply";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("en", "services/supply", meta("en"));

export default function Page() {
  return <View lang="en" />;
}
