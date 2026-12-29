import View, { meta } from "@/views/Buyer";
import { BUYERS } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ buyer: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => BUYERS.map((b) => ({ buyer: b.id }));
export async function generateMetadata({ params }: Props) { const { buyer } = await params; return pageMetadata("ar", buyer, meta("ar", buyer)); }

export default async function Page({ params }: Props) {
  return <View lang="ar" id={(await params).buyer} />;
}
