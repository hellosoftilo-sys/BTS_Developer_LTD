import PropertyDetailsView from "@/src/components/module/custom/properties/PropertyDetailsView";
import { translations } from "@/src/data/translations";

export function generateStaticParams() {
  return translations.en.properties.items.map((item) => ({
    id: item.id,
  }));
}

export default async function PropertyDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <PropertyDetailsView id={id} />;
}
