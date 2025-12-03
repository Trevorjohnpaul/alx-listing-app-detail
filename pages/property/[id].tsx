import { useRouter } from "next/router";
import PropertyDetail from "@/components/property/PropertyDetail";
import { PROPERTYLISTINGSAMPLE } from "@/constants/index";

export default function PropertyPage() {
  const router = useRouter();
  const { id } = router.query;

  const property = PROPERTYLISTINGSAMPLE.find((p) => p.name === id);

  if (!property) return <p className="p-6">Property not found</p>;

  return <PropertyDetail property={property} />;
}
