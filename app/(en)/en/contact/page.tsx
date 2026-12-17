import View, { meta } from "@/views/Contact";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("en", "contact", meta("en"));

export default function Page() {
  return <View lang="en" />;
}
