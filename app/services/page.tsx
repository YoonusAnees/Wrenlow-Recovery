import { ServicesHero } from "@/app/components/services/ServicesHero";
import { ServicesExplorer } from "@/app/components/services/ServicesExplorer";

import { getAllServices } from "@/app/lib/data/services";

export default function ServicesPage() {
  const services = getAllServices();

  return (
    <>
      <ServicesHero />

      <ServicesExplorer services={services} />
    </>
  );
}
