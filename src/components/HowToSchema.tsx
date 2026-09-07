import { SITE_URL } from "@/lib/site";

type HowToStep = { name: string; text: string };

type HowToSchemaProps = {
  name: string;
  description?: string;
  steps: HowToStep[];
  image?: string;
};

export default function HowToSchema({
  name,
  description,
  steps,
  image = `${SITE_URL}/y999.webp`,
}: HowToSchemaProps) {
  const data = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name,
    description,
    image,
    step: steps.map((step, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      name: step.name,
      text: step.text,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
