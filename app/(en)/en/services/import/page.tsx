import View, { meta } from "@/views/Import";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("en", "services/import", meta("en"));

export default function Page() {
  return <View lang="en" />;
}
