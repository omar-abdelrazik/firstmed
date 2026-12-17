import View, { meta } from "@/views/Products";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("ar", "products", meta("ar"));

export default function Page() {
  return <View lang="ar" />;
}
