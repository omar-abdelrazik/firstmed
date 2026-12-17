import View, { meta } from "@/views/Partners";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("en", "services/partners", meta("en"));

export default function Page() {
  return <View lang="en" />;
}
