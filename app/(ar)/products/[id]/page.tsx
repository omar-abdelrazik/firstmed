import View, { meta } from "@/views/Product";
import { PRODUCTS } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ id: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => PRODUCTS.map((p) => ({ id: p.id }));
export async function generateMetadata({ params }: Props) { const { id } = await params; return pageMetadata("ar", `products/${id}`, meta("ar", id)); }

export default async function Page({ params }: Props) {
  return <View lang="ar" id={(await params).id} />;
}
