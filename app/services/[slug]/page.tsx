import { notFound } from "next/navigation";
import Link from "next/link";

import { getServiceBySlug, getServiceSlugs } from "@/app/lib/data/services";

export const dynamicParams = false;

export function generateStaticParams() {
  return getServiceSlugs().map((slug) => ({ slug }));
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return (
    <main>
      <h1>{service.name}</h1>

      <p>{service.summary}</p>

      <p>
        From £{service.priceFromGbp}
        {service.slug === "accident-storage" ? " per day" : ""}
      </p>

      <p>Availability: {service.availability}</p>
      <p>Vehicles: {service.vehicles.join(", ")}</p>

      <h2>What is included</h2>

      <ul>
        {service.includes.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <Link href="/services/">back To all Services</Link>
    </main>
  );
}
