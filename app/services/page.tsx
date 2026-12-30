import Link from "next/link";
import { getAllServices } from "@/app/lib/data/services";
import { filterServices } from "@/app/lib/data/service-filters";
import type { ServiceFilters } from "@/app/lib/data/service-filters";

export default function Page() {
  const services = getAllServices();

  //   const resetFilters: ServiceFilters = {};
  //   const results = filterServices(services, resetFilters);

  //   console.log(results.length);

  //   const filteredServices = filterServices(services, {
  //     category: "Breakdown",
  //   });

  //   console.log(filteredServices.length);

  //   console.log(
  //     filterServices(services, {
  //       query: "  tyres  ",
  //     }).map((service) => service.name),
  //   );

  //   console.log(
  //     filterServices(services, {
  //       availability: "24/7",
  //     }).length,
  //   );

  return (
    <main>
      <h1>Our Services</h1>
      <p>Total Services: {services.length}</p>
      <ul>
        {services.map((service) => (
          <li key={service.slug}>
            <Link href={`/services/${service.slug}`}>{service.name}</Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
