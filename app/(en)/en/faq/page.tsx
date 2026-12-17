import View, { meta } from "@/views/Faq";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("en", "faq", meta("en"));

export default function Page() {
  return <View lang="en" />;
}
