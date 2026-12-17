import View, { meta } from "@/views/Government";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("en", "services/government", meta("en"));

export default function Page() {
  return <View lang="en" />;
}
