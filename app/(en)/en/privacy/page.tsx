import View, { meta } from "@/views/Privacy";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("en", "privacy", meta("en"));

export default function Page() {
  return <View lang="en" />;
}
