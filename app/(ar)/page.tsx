import View, { meta } from "@/views/Home";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("ar", "", meta("ar"));

export default function Page() {
  return <View lang="ar" />;
}
