import Link from "next/link";
import { getAllServices } from "@/app/lib/data/services";

export default function Page() {
  const services = getAllServices();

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
