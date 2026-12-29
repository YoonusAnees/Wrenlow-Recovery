export function generateStaticParams() {
  return [
    { slug: "vehicle-recovery" },
    { slug: "breakdown-recovery" },
    { slug: "vehicle-transport" },
  ];
}

export default function Page() {
  return <div>Services</div>;
}
