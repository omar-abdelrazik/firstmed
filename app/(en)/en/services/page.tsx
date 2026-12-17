import View, { meta } from "@/views/Services";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("en", "services", meta("en"));

export default function Page() {
  return <View lang="en" />;
}
