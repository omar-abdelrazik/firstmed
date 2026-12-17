import View, { meta } from "@/views/Manufacturing";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("en", "manufacturing", meta("en"));

export default function Page() {
  return <View lang="en" />;
}
