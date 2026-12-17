import View, { meta } from "@/views/Export";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("en", "services/export", meta("en"));

export default function Page() {
  return <View lang="en" />;
}
