import View, { meta } from "@/views/Enterprises";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("en", "services/enterprises", meta("en"));

export default function Page() {
  return <View lang="en" />;
}
