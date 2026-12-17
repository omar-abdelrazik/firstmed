import View, { meta } from "@/views/Home";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("en", "", meta("en"));

export default function Page() {
  return <View lang="en" />;
}
