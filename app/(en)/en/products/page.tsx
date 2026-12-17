import View, { meta } from "@/views/Products";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("en", "products", meta("en"));

export default function Page() {
  return <View lang="en" />;
}
