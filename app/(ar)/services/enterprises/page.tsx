import View, { meta } from "@/views/Enterprises";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("ar", "services/enterprises", meta("ar"));

export default function Page() {
  return <View lang="ar" />;
}
